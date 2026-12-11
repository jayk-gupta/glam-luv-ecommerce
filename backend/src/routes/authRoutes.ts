import express from "express";
import { jwtAuthMiddleware } from "../jwt.js";
import { asyncHandler } from "../middleware/errorHandler.js";
import {
  startSignup,
  verifyOtp,
  completeSignup,
  login,
  logout,
  getMe,
} from "../controllers/authController.js";

const router = express.Router();
// Step 1: Start signup by sending OTP to email
router.post("/signup/start", startSignup); // expects { email }

// Step 2: Verify OTP
router.post("/verify-otp", verifyOtp); // expects { email, otp }

// Step 3: Complete signup (set password, other info)
router.post("/signup/complete", completeSignup); // expects { email, password, name, phone }

// Login route
router.post("/login", login); // expects { email, password }

router.post("/logout", logout);

// asyncHandler is here for its types: getMe reads req.userPayload, which
// plain Express types don't know about. getMe catches its own errors.
router.get("/me", jwtAuthMiddleware, asyncHandler(getMe));

export default router;
