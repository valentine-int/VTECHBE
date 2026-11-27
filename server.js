import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import reviewRoutes from "./routes/reviewRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Home endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to SceneIt Movie Review API"
    });
});

// Review routes
app.use("/api/reviews", reviewRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint not found"
    });
});

// Server
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`SceneIt API running on port ${PORT}`);
});
