import express from "express";
import multer from "multer";
import { auth } from "../middleware/auth.js";
import {
  generateArticles,
  generateBlogTitle,
  generateImage,
  removeImageBackground,
  removeImageObject,
  resumeReview
} from "../controllers/AIcontroller.js";

const airoutes = express.Router();

// Multer setup for file uploads
const upload = multer({ dest: "uploads/" });

// ================== AI ENDPOINTS ==================

// Generate article (mock or real)
airoutes.post("/generate-article", auth, generateArticles);

// Generate blog title
airoutes.post("/generate-blog-title", auth, generateBlogTitle);

// Generate image
airoutes.post("/generate-image", auth, generateImage);

// Remove image background (expects a file field named 'image')
airoutes.post("/remove-image-background", auth, upload.single("image"), removeImageBackground);

// Remove object from image (expects a file field named 'image')
airoutes.post("/remove-image-object", auth, upload.single("image"), removeImageObject);

// Resume review (expects a file field named 'resume')
airoutes.post("/resume-review", auth, upload.single("resume"), resumeReview);

export default airoutes;
