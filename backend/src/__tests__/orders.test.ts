import { createApp } from "../app";
import { InMemoryStore } from "../store/inMemoryStore";
import { api } from "../test/api";

describe("Orders API", () => {
  it("creates an order and returns initial status", async () => {
    const store = new InMemoryStore();
    const app = createApp(store);

    const res = await api(app)
      .post("/api/orders")
      .send({
        items: [{ itemId: "pizza-margherita", quantity: 2 }],
        delivery: {
          name: "John Doe",
          address: "221B Baker Street",
          phone: "+1 555 123 4567"
        }
      });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("orderId");
    expect(res.body.status).toBe("Order Received");

    const orderId = res.body.orderId;
    const getRes = await api(app).get(`/api/orders/${orderId}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.id).toBe(orderId);
    expect(getRes.body.status).toBe("Order Received");
  });

  it("rejects invalid order payload", async () => {
    const app = createApp(new InMemoryStore());

    const res = await api(app)
      .post("/api/orders")
      .send({
        items: [{ itemId: "pizza-margherita", quantity: 0 }],
        delivery: {
          name: "J",
          address: "x",
          phone: "abc"
        }
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error", "VALIDATION_ERROR");
  });

  it("updates order status and persists it", async () => {
    const store = new InMemoryStore();
    const app = createApp(store);

    const created = await api(app)
      .post("/api/orders")
      .send({
        items: [{ itemId: "burger-cheeseburger", quantity: 1 }],
        delivery: {
          name: "Jane",
          address: "742 Evergreen Terrace",
          phone: "555-100-2000"
        }
      });

    const orderId = created.body.orderId as string;
    const updateRes = await api(app)
      .post(`/api/orders/${orderId}/status`)
      .send({ status: "Preparing" });

    expect(updateRes.status).toBe(200);
    expect(updateRes.body.status).toBe("Preparing");

    const getRes = await api(app).get(`/api/orders/${orderId}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.status).toBe("Preparing");
  });
});
