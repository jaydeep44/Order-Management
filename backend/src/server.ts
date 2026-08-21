import { loadEnv } from "./config/loadEnv";
import { createServer } from "node:http";
import { createApp } from "./app";
import { InMemoryStore } from "./store/inMemoryStore";

loadEnv();

const PORT = Number(process.env.PORT || 4000);

const store = new InMemoryStore();
const app = createApp(store);

const server = createServer(app);

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`[backend] listening on http://localhost:${PORT}`);
});
