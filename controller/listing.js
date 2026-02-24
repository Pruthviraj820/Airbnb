const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
    const filter = {};
    if (req.query.title && req.query.title.trim()) {
        filter.title = { $regex: req.query.title.trim(), $options: "i" };
    }
    if (req.query.country && req.query.country.trim()) {
        filter.country = { $regex: req.query.country.trim(), $options: "i" };
    }
    if (req.query.minPrice !== undefined && req.query.minPrice !== "") {
        const min = Number(req.query.minPrice);
        if (!isNaN(min)) filter.price = { ...filter.price, $gte: min };
    }
    if (req.query.maxPrice !== undefined && req.query.maxPrice !== "") {
        const max = Number(req.query.maxPrice);
        if (!isNaN(max)) filter.price = { ...filter.price, $lte: max };
    }
    const allListings = await Listing.find(filter);
    res.render("listings/index", {
        allListings,
        titleQuery: req.query.title || "",
        countryQuery: req.query.country || "",
        minPriceQuery: req.query.minPrice !== undefined ? req.query.minPrice : "",
        maxPriceQuery: req.query.maxPrice !== undefined ? req.query.maxPrice : ""
    });
}


module.exports.renderNewForm = (req, res) => {
    
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path :"reviews" , populate :{path :"author"}}).populate("owner");
    if(!listing){
         req.flash("error" , "listing does not exist");
        return  res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image ={url , filename};
    await newListing.save();
    req.flash("success" , "New listing created")
    res.redirect("/listings");
    // console.log(listing);
};

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
         req.flash("error" , "listing does not exist");
        return  res.redirect("/listings");
    }
    res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
    
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url , filename};
        await listing.save();
    }
    
    req.flash("success" , "listing updated");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let delListing = await Listing.findByIdAndDelete(id);
    console.log(delListing);
    req.flash("success" , " listing deleted")
    res.redirect("/listings");
}