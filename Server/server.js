
import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import airoutes from "./routes/airoutes.js";
import cloudinary from "./configs/cloudinary.js";
import useRouter from "./routes/userRouter.js";

const app = express();

app.use(cors());
app.use(express.json());

// Clerk middleware
app.use(clerkMiddleware());

// Test route
app.get("/", (req, res) => res.send("Server is live!"));

// Auth-protected routes
app.use(requireAuth());
app.use("/api/ai", airoutes);
app.use("/api/user",useRouter)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});


// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import aiRouter from "./routes/airoutes.js";
// import { auth } from "./middleware/auth.js"; // assuming you have this

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/ai", aiRouter);

// // Default route
// app.get("/", (req, res) => res.send("Server is live"));

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
