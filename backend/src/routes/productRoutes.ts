import express from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import {
  searchProducts,
  getProducts,
  getProductById,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/search", asyncHandler(searchProducts));
router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProductById));

export default router;
