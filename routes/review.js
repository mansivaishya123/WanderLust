const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsysnc.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");
// CREATE REVIEW
router.post(
    "/:id/reviews",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview)
);


// DELETE REVIEW
router.delete(
    "/:id/reviews/:reviewId",
    isLoggedIn,
    isReviewAuthor,  // ✅ ADD KIYA
    wrapAsync(reviewController.destroyReview)
);

module.exports = router;