// Loads .env on your laptop. On Vercel the variables come from the dashboard.
import "dotenv/config";
import express, { Request, Response } from "express";
// Named import: it resolves the same way whichever type file a compiler
// picks (Vercel's picked one where the default import didn't work).
import { rateLimit } from "express-rate-limit";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./db.js";
import { asyncHandler, errorHandler, HttpError } from "./middleware/errorHandler.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import chatbotRoutes from "./routes/chatbotRoutes.js";

const app = express();

// Vercel sits in front of the app. This makes req.ip the visitor's address
// instead of Vercel's, so each visitor gets their own rate limit.
app.set("trust proxy", 1);

///////////////////////////////////////////////////////////////////
// CORS
app.use(
  cors({
    origin: ["http://localhost:5173", "https://ecom-frontend-swart.vercel.app"],
    credentials: true,
  })
);
//////////////////////////////////////////////////////////////////
// RATE LIMITING

// Global limiter for all routes
const globalAPILimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 80,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      status: 429,
      error: "Too Many Requests",
      message: "Too many requests from this IP. Please try again after 15 minutes.",
    });
  },
});

// Auth limiter
const authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      status: 429,
      error: "Rate Limit Exceeded",
      message: "Too many login/signup attempts. Please try again later.",
    });
  },
});

// Chatbot limiter
const chatbotLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      status: 429,
      error: "Rate Limit Exceeded",
      message: "Too many chatbot requests. Please slow down.",
    });
  },
});

app.use(cookieParser());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("homepage");
});

// Quick check that the app is running and can reach the database.
app.get("/api/health", async (req: Request, res: Response) => {
  try {
    const db = await connectDB();
    await db.connection.db!.admin().ping();
    res.json({ status: "ok", database: "connected" });
  } catch (err: any) {
    console.error("Health check failed:", err.message);
    res.status(503).json({ status: "error", database: "disconnected" });
  }
});

app.use("/api", globalAPILimiter);

// Make sure the database is connected before any route below runs.
app.use(
  "/api",
  asyncHandler(async (req, res, next) => {
    try {
      await connectDB();
    } catch (err: any) {
      console.error("MongoDB connection error:", err.message);
      throw new HttpError(503, "Database unavailable. Please try again.");
    }
    next();
  })
);

///////////////////////////////////////////////////////////
// ROUTES (imported at the top of this file)
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/user/profile", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/chatbot", chatbotLimiter, chatbotRoutes);

// Must stay last: catches errors from everything above.
app.use(errorHandler);

// Vercel imports this and runs it for each request.
export default app;
