import express from "express";

import { getAllReviews, getReviewById, createReview, updateReview, deleteReview
} from "../controllers/reviewController.js";

const router = express.Router();

// GET all reviews + search & filter
router.get("/", getAllReviews);

// GET review by ID
router.get("/:id", getReviewById);

// CREATE review
router.post("/", createReview);

// UPDATE review
router.put("/:id", updateReview);

// DELETE review
router.delete("/:id", deleteReview);

export default router;