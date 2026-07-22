import express from "express";
import {
  uploadVideo,
  uploadBeforeAfter,
  getAllMedia,
  getMediaById,
  updateMedia,
  deleteMedia,
  getMediaStats,
} from "../controller/MediaController.js";
import { isAdminAuthenticated } from "../middlewares/Auth.js"; // Use your actual export

const router = express.Router();

// Public routes (no authentication needed for viewing)
router.get("/all-media", getAllMedia);
router.get("/media/:id", getMediaById);
router.get("/stats", getMediaStats);

// Protected routes (admin only)
router.post("/upload-video", isAdminAuthenticated, uploadVideo);
router.post("/upload-before-after", isAdminAuthenticated, uploadBeforeAfter);
router.put("/media/:id", isAdminAuthenticated, updateMedia);
router.delete("/media/:id", isAdminAuthenticated, deleteMedia);

export default router;
