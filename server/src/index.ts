import Fastify from "fastify";
import { GRID_SIZE } from "@chestdle/shared";

const app = Fastify();
app.get("/api/health", async () => ({ ok: true, gridSize: GRID_SIZE }));
await app.listen({ port: 3000, host: "0.0.0.0" });