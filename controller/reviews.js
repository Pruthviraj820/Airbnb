const Listing = require("../models/listing")
const Review = require("../models/review");

module.exports.createReview = async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    console.log("new review saved");
     req.flash("success" , "New Review created")
    res.redirect(`/listings/${listing._id}`);
    // res.send("new review saved");
}


module.exports.destroyReview = async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } })
    //pull :  reviews array madhe  jya pn review chi reviewId match hoil . tya
    //review la remove karyca .  
    await Review.findByIdAndDelete(reviewId);
     req.flash("success" , "Review Deleted")
    res.redirect(`/listings/${id}`);
}