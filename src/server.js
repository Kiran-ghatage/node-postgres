import express from "express";
import { config } from "dotenv";

import movieRoutes from "./routes/movieRoutes.js";
import { connectDB, disConnectDB } from "./config/db.js";
config();
connectDB();

const app = express();
//API routes
app.use("/movies", movieRoutes);

const PORT = 5001;

const server = app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});

process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection", err);
  server.close(async () => {
    await disConnectDB();
    process.exit(1);
  });
});

process.on("uncaughtException", async (err) => {
  console.error("Unhandled Exception", err);
  await disConnectDB();
  process.exit(1);
});

process.on("SIGTERM", (err) => {
  console.error("SIGTERM received, serring down gracefully", err);
  server.close(async () => {
    await disConnectDB();
    process.exit(1);
  });
});
