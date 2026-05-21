const Listing = require("../models/listing");

// ─── INDEX ────────────────────────────────────────────────────────────────────
module.exports.index = async (req, res, next) => {
    try {
        const allListings = await Listing.find({});
        res.render("listings/index", { allListings });
    } catch (err) {
        next(err);
    }
};

// ─── RENDER NEW FORM ──────────────────────────────────────────────────────────
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// ─── SHOW LISTING ─────────────────────────────────────────────────────────────
module.exports.showListing = async (req, res, next) => {
    try {
        const { id } = req.params;
        const listing = await Listing.findById(id)
            .populate({
                path: "reviews",
                populate: { path: "author" },
            })
            .populate("owner");

        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }

        res.render("listings/show", { listing });
    } catch (err) {
        next(err);
    }
};

// ─── CREATE LISTING ───────────────────────────────────────────────────────────
module.exports.createListing = async (req, res, next) => {
    try {
        let url = req.file.path;
        let filename = req.file.filename;

        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;
        newListing.image = { url, filename };

        await newListing.save();
        req.flash("success", "Successfully created a new listing!");
        res.redirect("/listings");
    } catch (err) {
        next(err);
    }
};

// ─── RENDER EDIT FORM ─────────────────────────────────────────────────────────
module.exports.renderEditForm = async (req, res, next) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }

        let originalImageUrl = listing.image.url;
        originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");

        res.render("listings/edit.ejs", { listing, originalImageUrl });
    } catch (err) {
        next(err);
    }
};

// ─── UPDATE LISTING ───────────────────────────────────────────────────────────
module.exports.updateListing = async (req, res, next) => {
    try {
        const { id } = req.params;

        let listing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true });

        if (!listing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }

        if (typeof req.file !== "undefined") {
            listing.image = { url: req.file.path, filename: req.file.filename };
            await listing.save();
        }

        req.flash("success", "Listing updated successfully!");
        res.redirect(`/listings/${id}`);
    } catch (err) {
        next(err);
    }
};

// ─── DELETE LISTING ───────────────────────────────────────────────────────────
module.exports.destroyListing = async (req, res, next) => {
    try {
        await Listing.findByIdAndDelete(req.params.id);
        req.flash("success", "Listing deleted successfully!");
        res.redirect("/listings");
    } catch (err) {
        next(err);
    }
};