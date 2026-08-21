import { createApp } from "../app";
import { InMemoryStore } from "../store/inMemoryStore";
import { api } from "../test/api";

describe("GET /api/menu", () => {
  it("returns menu items with expected fields", async () => {
    const app = createApp(new InMemoryStore());
    const res = await api(app).get("/api/menu");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);

    const first = res.body[0];
    expect(first).toHaveProperty("id");
    expect(first).toHaveProperty("name");
    expect(first).toHaveProperty("description");
    expect(first).toHaveProperty("price");
    expect(first.price).toHaveProperty("amount");
    expect(first.price).toHaveProperty("currency", "USD");
    expect(first).toHaveProperty("imageUrl");
  });
});
