import Redis from "ioredis";

export const redisClient = new Redis({
  host: "127.0.0.1",  // or "localhost"
  port: process.env.REDIS_URL,
});

redisClient.on("connect", () => console.log("Redis connected"));
redisClient.on("error", (err) => console.log("Redis error: ", err));
