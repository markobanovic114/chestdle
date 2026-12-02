import Fastify from "fastify";
import { N } from "@chestdle/shared";

const app = Fastify();
app.get("/api/health", async () => ({ ok: true, gridSize: N }));
await app.listen({ port: 3000, host: "0.0.0.0" });