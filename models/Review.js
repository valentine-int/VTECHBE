import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Movie title is required"],
            trim: true
        },

        releaseYear: {
            type: Number,
            required: [true, "Release year is required"]
        },

        genre: {
            type: [String],
            required: [true, "Genre is required"]
        },

        rating: {
            type: Number,
            required: [true, "Rating is required"],
            min: [0, "Rating cannot be less than 0"],
            max: [10, "Rating cannot be greater than 10"]
        },

        review: {
            type: String,
            required: [true, "Review is required"],
            trim: true
        },

        status: {
            type: String,
            enum: ["watched", "watchlist"],
            default: "watched"
        },

        posterPath: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Review = mongoose.model("Review", reviewSchema);

export default Review;