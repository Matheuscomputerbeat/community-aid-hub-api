const request = require("supertest");
const { describe, it, expect } = require("vitest");
const { createApp } = require("./app");

describe("health", () => {
  it("GET /health should return ok", async () => {
    const app = createApp();
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
