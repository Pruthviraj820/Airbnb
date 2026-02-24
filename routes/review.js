const express = require("express");
const router = express.Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");

const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedin, isReviewAuthor} = require("../middleware.js")
//for validating review
const reviewController = require("../controller/reviews.js")



//Review Route
//post Route
router.post("/",isLoggedin , validateReview, wrapAsync(reviewController.createReview));




//Delete route for Reviews
router.delete("/:reviewId", isLoggedin,isReviewAuthor,wrapAsync(reviewController.destroyReview))


module.exports = router ;
