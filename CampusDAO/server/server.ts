
import express, {
  Request,
  Response,
  NextFunction,
} from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { Pool } from "pg";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

export const db = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "campusdao",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD,
});

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in .env");
}

interface AuthRequest extends Request {
  userId?: string;
}

function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authReq = req as AuthRequest;
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json({ message: "Authorization token required" });
    return;
  }

  const token = header.slice(7);

  try {
    const decoded = jwt.verify(token, JWT_SECRET!);

    if (typeof decoded === "string" || !decoded.userId) {
      res.status(401).json({ message: "Invalid token" });
      return;
    }

    authReq.userId = decoded.userId as string;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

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
      message: "Database connection failed",
    });
  }
});

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 100
    ) {
      res.status(400).json({ message: "Name must contain 2–100 characters" });
      return;
    }

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      res.status(400).json({ message: "Invalid email address" });
      return;
    }

    if (
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 72
    ) {
      res.status(400).json({ message: "Password must contain 8–72 characters" });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await db.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name.trim(), normalizedEmail, passwordHash]
    );

    const user = result.rows[0];

    const token = jwt.sign(
      { userId: user.id },
      JWT_SECRET!,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      message: "Account created successfully",
      token,
      user,
    });
  } catch (error: any) {
    if (error.code === "23505") {
      res.status(409).json({
        message: "An account with this email already exists",
      });
      return;
    }

    console.error("Registration error:", error);
    res.status(500).json({ message: "Registration failed" });
  }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      res.status(400).json({ message: "Email and password are required" });
      return;
    }

    const result = await db.query(
      `SELECT id, name, email, password_hash
       FROM users
       WHERE email = $1`,
      [email.trim().toLowerCase()]
    );

    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    const token = jwt.sign(
      { userId: user.id },
      JWT_SECRET!,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
});

// CURRENT USER
app.get(
  "/api/auth/me",
  authenticateToken,
  async (req: Request, res: Response) => {
    try {
      const userId = (req as AuthRequest).userId;

      const result = await db.query(
        `SELECT id, name, email, created_at
         FROM users
         WHERE id = $1`,
        [userId]
      );

      if (!result.rows[0]) {
        res.status(404).json({ message: "User not found" });
        return;
      }

      res.json({ user: result.rows[0] });
    } catch (error) {
      console.error("Profile error:", error);
      res.status(500).json({ message: "Could not load profile" });
    }
  }
);

const PORT = Number(process.env.PORT || 4000);

const server = app.listen(PORT, () => {
  console.log(`CampusDAO API running on port ${PORT}`);
});

async function shutdown() {
  server.close();
  await db.end();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
