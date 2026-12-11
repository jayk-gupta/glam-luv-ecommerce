import express from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";
import { jwtAuthMiddleware } from "../jwt.js";
import { asyncHandler } from "../middleware/errorHandler.js";
const router = express.Router()

router.get("/", jwtAuthMiddleware, asyncHandler(getCart));
router.post("/add", jwtAuthMiddleware, asyncHandler(addToCart));
router.patch("/update", jwtAuthMiddleware, asyncHandler(updateCartItem));
router.delete("/remove", jwtAuthMiddleware, asyncHandler(removeFromCart));
router.delete("/clear", jwtAuthMiddleware, asyncHandler(clearCart));

export default router;
