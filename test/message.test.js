import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js";  

let mongoServer;
let token;
let userId;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Signup
  await request(app)
    .post("/api/v1/users/signup")
    .send({ name: "Test", email: "msg@test.com", password: "123456" });

 
  const user = await mongoose.model("User").findOne({ email: "msg@test.com" });
  user.status = "Verified";
  await user.save();
  userId = user._id.toString();

  // Login
  const loginRes = await request(app)
    .post("/api/v1/users/signin")
    .send({ email: "msg@test.com", password: "123456" });

  token = loginRes.body.accessToken;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("Message API", () => {
  let messageId;

  it("should create a new message", async () => {
    const res = await request(app)
      .post("/api/v1/message/messages")
      .set("Authorization", `Bearer ${token}`)
      .send({ recipient: userId, text: "Hello World!" });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("_id");
    messageId = res.body._id;
  });

  it("should retrieve messages between users", async () => {
    const res = await request(app)
      .get(`/api/v1/message/${userId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("should soft delete a message", async () => {
    const res = await request(app)
      .delete(`/api/v1/message/${messageId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toMatch(/deleted successfully/i);
  });
});
