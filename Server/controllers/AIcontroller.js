import OpenAI from "openai";
import sql from "../configs/db.js";
import axios from "axios";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import * as pdf from "pdf-parse";
import FormData from "form-data";

// Initialize OpenAI
const AI = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// ================== MOCK GENERATE ARTICLE ==================
export const generateArticles = async (req, res) => {
  try {
    const { userId } = typeof req.auth === "function" ? await req.auth() : req.auth;
    const { prompt, length } = req.body;

    if (!prompt) return res.json({ success: false, message: "Prompt is required" });

    // Mock AI content
    const content = `This is a mocked AI-generated article about: "${prompt}". 
It is approximately ${length} words long. You can now see the article text on the frontend!`;

    // Save to DB
    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'article')
    `;

    res.json({ success: true, content });
  } catch (error) {
    console.error("Error in generateArticles:", error);
    res.json({ success: false, message: error.message });
  }
};

// ================== GENERATE BLOG TITLE ==================
export const generateBlogTitle = async (req, res) => {
  try {
    const { userId } = req.auth;
    const { prompt } = req.body;

    if (!prompt) return res.json({ success: false, message: "Prompt is required" });

    const response = await AI.chat.completions.create({
      model: "gemini-3-flash-preview",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 100,
    });

    const content = response.choices[0].message.content;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, ${prompt}, ${content}, 'blog-title')
    `;

    res.json({ success: true, content });
  } catch (error) {
    console.error("Error in generateBlogTitle:", error);
    res.json({ success: false, message: error.message });
  }
};

// ================== GENERATE IMAGE ==================
export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth;
    const { prompt, publish } = req.body;

    if (!prompt) return res.json({ success: false, message: "Prompt is required" });

    const formData = new FormData();
    formData.append("prompt", prompt);

    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: { "x-api-key": process.env.CLIPDROP_API_KEY },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(data).toString("base64")}`;

    const upload = await cloudinary.uploader.upload(base64Image);

    await sql`
      INSERT INTO creations (user_id, prompt, content, type, publish)
      VALUES (${userId}, ${prompt}, ${upload.secure_url}, 'image', ${publish ?? false})
    `;

    res.json({ success: true, content: upload.secure_url });
  } catch (error) {
    console.error("Error in generateImage:", error);
    res.json({ success: false, message: error.message });
  }
};

// ================== REMOVE IMAGE BACKGROUND ==================
export const removeImageBackground = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.json({ success: false, message: "No image uploaded" });

    const formData = new FormData();
    formData.append("image_file", fs.createReadStream(file.path));

    const { data } = await axios.post(
      "https://clipdrop-api.co/remove-background/v1",
      formData,
      {
        headers: { "x-api-key": process.env.CLIPDROP_API_KEY },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(data).toString("base64")}`;

    res.json({ success: true, content: base64Image });
  } catch (error) {
    console.error("Error in removeImageBackground:", error);
    res.json({ success: false, message: error.message });
  }
};

// ================== REMOVE IMAGE OBJECT ==================
export const removeImageObject = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.json({ success: false, message: "No image uploaded" });

    const formData = new FormData();
    formData.append("image_file", fs.createReadStream(file.path));

    const { data } = await axios.post(
      "https://clipdrop-api.co/remove-object/v1",
      formData,
      {
        headers: { "x-api-key": process.env.CLIPDROP_API_KEY },
        responseType: "arraybuffer",
      }
    );

    const base64Image = `data:image/png;base64,${Buffer.from(data).toString("base64")}`;

    res.json({ success: true, content: base64Image });
  } catch (error) {
    console.error("Error in removeImageObject:", error);
    res.json({ success: false, message: error.message });
  }
};

// ================== RESUME REVIEW ==================
export const resumeReview = async (req, res) => {
  try {
    const { userId } = req.auth;
    const resume = req.file;

    if (!resume) return res.json({ success: false, message: "No file uploaded" });

    const dataBuffer = fs.readFileSync(resume.path);
    const pdfData = await pdf.default(dataBuffer);

    const prompt = `Review this resume and give feedback:\n${pdfData.text}`;

    const response = await AI.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content;

    await sql`
      INSERT INTO creations (user_id, prompt, content, type)
      VALUES (${userId}, 'Resume review', ${content}, 'resume-review')
    `;

    res.json({ success: true, content });
  } catch (error) {
    console.error("Error in resumeReview:", error);
    res.json({ success: false, message: error.message });
  }
};
