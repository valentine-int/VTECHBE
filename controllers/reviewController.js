import Review from "../models/Review.js";

// GET ALL REVIEWS, SEARCH, & FILTER
export const getAllReviews = async (req, res) => {
    try {
        const { search, status, genre } = req.query;

        let filter = {};

        // Search berdasarkan judul film
        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Filter berdasarkan status
        if (status) {
            filter.status = status;
        }

        // Filter berdasarkan genre
        if (genre) {
            filter.genre = {
                $regex: genre,
            $options: "i"
            };
        }

        const reviews = await Review.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            total: reviews.length,
            data: reviews
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve movie reviews",
            error: error.message
        });
    }
};


// GET REVIEW BY ID
export const getReviewById = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Movie review not found"
            });
        }

        res.status(200).json({
            success: true,
            data: review
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid review ID"
        });
    }
};


// CREATE REVIEW
// CREATE REVIEW
export const createReview = async (req, res) => {
    try {
        console.log("REQUEST BODY:", req.body);

        const review = await Review.create(req.body);

        res.status(201).json({
            success: true,
            message: "Movie review created successfully",
            data: review
        });

    } catch (error) {
        console.error("CREATE REVIEW ERROR:", error);

        res.status(400).json({
            success: false,
            message: "Failed to create movie review",
            error: error.message
        });
    }
};


// UPDATE REVIEW
export const updateReview = async (req, res) => {
    try {
        const review = await Review.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Movie review not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Movie review updated successfully",
            data: review
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to update movie review",
            error: error.message
        });
    }
};


// DELETE REVIEW
export const deleteReview = async (req, res) => {
    try {
        const review = await Review.findByIdAndDelete(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: "Movie review not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Movie review deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to delete movie review",
            error: error.message
        });
    }
};