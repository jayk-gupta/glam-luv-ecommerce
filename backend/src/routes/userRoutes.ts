import express from "express";
import { jwtAuthMiddleware } from "../jwt.js";
import { asyncHandler } from "../middleware/errorHandler.js";
import {
  getProfile,
  updateProfile,
  deleteProfile,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/get", jwtAuthMiddleware, asyncHandler(getProfile));
router.patch("/update", jwtAuthMiddleware, asyncHandler(updateProfile));
router.delete("/delete", jwtAuthMiddleware, asyncHandler(deleteProfile));

export default router;
