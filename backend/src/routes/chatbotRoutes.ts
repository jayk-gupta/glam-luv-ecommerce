import express from "express";
import multer from "multer";
import { analyzeImage, getChatbot } from "../controllers/chatbotController.js";
import { jwtAuthMiddleware } from "../jwt.js";
import { asyncHandler, HttpError } from "../middleware/errorHandler.js";

const router = express.Router();

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

const upload = multer({
  storage: multer.memoryStorage(), // keep the file in memory, never on disk
  limits: { fileSize: 4 * 1024 * 1024, files: 1 }, // 4 MB (Vercel's limit is 4.5 MB)
  fileFilter: (req, file, cb) => {
    if (ALLOWED_TYPES.includes(file.mimetype)) return cb(null, true);
    cb(new HttpError(415, "Only JPG, PNG, WEBP or HEIC images are allowed"));
  },
});

router.post("/chat", jwtAuthMiddleware, asyncHandler(getChatbot));
// Login is checked first, so a logged-out visitor's file is never even read.
router.post("/analyzeImage", jwtAuthMiddleware, upload.single("file"), asyncHandler(analyzeImage));

export default router;
