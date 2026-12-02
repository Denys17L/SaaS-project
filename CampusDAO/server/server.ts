
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
  })
);

app.use(express.json());

// PostgreSQL connection
export const db = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "campusdao",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
});

// Health check
app.get("/api/health", async (_req, res) => {
  try {
    const result = await db.query("SELECT NOW() AS time");

    res.json({
      status: "OK",
      message: "CampusDAO API is running",
      database: "connected",
      time: result.rows[0].time,
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(503).json({
      status: "ERROR",
      message: "API is running, but database connection failed",
    });
  }
});

// Start server
const PORT = Number(process.env.PORT || 4000);

app.listen(PORT, () => {
  console.log(`CampusDAO API running on port ${PORT}`);
});

process.on("SIGINT", async () => {
  await db.end();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await db.end();
  process.exit(0);
});
