
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js";


jest.mock("../src/utils/redisClient.js", () => ({
  redisClient: {
    set: jest.fn(),
    get: jest.fn().mockResolvedValue("123456"), 
    del: jest.fn(),
    on: jest.fn(),
  },
}));

jest.setTimeout(30000); 

let mongoServer;
let server;

describe("Auth API", () => {
  const testEmail = "test@example.com";
  const testPassword = "password123";
  const testName = "test";

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);

    server = app.listen(0);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
    server.close();
  });

  it("should signup a new user and send OTP", async () => {
    const res = await request(server)
      .post("/api/v1/users/signup")
      .send({ name: testName, email: testEmail, password: testPassword });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("message");
  });

  it("should verify OTP", async () => {
    const res = await request(server)
      .post("/api/v1/users/verify-otp")
      .send({ email: testEmail, otp: "123456" });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message");
  });

  it("should signin verified user and return tokens", async () => {
    const res = await request(server)
      .post("/api/v1/users/signin")
      .send({ email: testEmail, password: testPassword });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("accessToken");
    expect(res.body).toHaveProperty("refreshToken");
  });
});
