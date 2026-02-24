const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");

const Listing = require("../models/listing.js");
const {isLoggedin , isOwner , validateListing} = require("../middleware.js")

const listingController = require("../controller/listing.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js")
const upload = multer({storage})


//index route
router.get("/", wrapAsync(listingController.index));



// router.post("/" , , (req , res )=>{
//         res.send(req.file)
//     })




//New Route
router.get("/new", isLoggedin,listingController.renderNewForm);



// show route
router.get("/:id", wrapAsync(listingController.showListing));



//Create Route
router.post("/", isLoggedin,  upload.single('listing[image]'),validateListing,wrapAsync(listingController.createListing));



//edit Route
router.get("/:id/edit", isLoggedin,isOwner,wrapAsync(listingController.editListing));



//update route
router.put("/:id", isLoggedin,isOwner , upload.single('listing[image]'),validateListing, wrapAsync(listingController.updateListing));


//Delete  ROute
router.delete("/:id", isLoggedin,isOwner,wrapAsync(listingController.destroyListing));

module.exports = router;
