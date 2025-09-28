import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js"; 

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("Auth API", () => {
  let testEmail = "test@example.com";
  let testPassword = "123456";
  let testName="test"

  it("should signup a new user and send OTP", async () => {
    const res = await request(app)
      .post("/api/v1/users/signup")
      .send({ name: "Test", name: testName, email: testEmail, password: testPassword });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("message");
    expect(res.body).toHaveProperty("otp");
  });

  it("should verify OTP", async () => {
    const otp = "123456"; 
    const res = await request(app)
      .post("/api/v1/users/verifyOtp")
      .send({ email: testEmail, otp });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message");
  });

  it("should signin verified user and return tokens", async () => {
    const res = await request(app)
      .post("/api/v1/users/signin")
      .send({ email: testEmail, password: testPassword });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("accessToken");
    expect(res.body).toHaveProperty("refreshToken");
  });
});
