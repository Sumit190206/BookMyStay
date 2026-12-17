const Listing = require("./models/listing.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("./Schema.js");
const Review = require("./models/review");



module.exports.isLoggedIn = (req,res,next)=>{
     if(!req.isAuthenticated()){
         if (req.method === "DELETE") {
            req.session.redirectUrl = `/listings/${req.params.id}`;
        } else {
            req.session.redirectUrl = req.originalUrl;
        }
        req.flash("error","You must be logged in ");
        return res.redirect("/login");
    }
    next();
}
module.exports.savedRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
        delete req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async (req,res,next)=>{
    let {id} = req.params;
        const listing = await Listing.findById(id);
        if(!listing.owner._id.equals(res.locals.currUser._id)){
            req.flash("error" , "You are not the owner of this listing");
            return res.redirect(`/listings/${id}`);
        }
        next();
}

module.exports.validateListing = (req,res,next)=>{
    let {error}= listingSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400 ,errMsg);
        }
        else{
            next();
        }
};


module.exports.isreviewAuthor = async (req,res,next)=>{
    let {id,reviewId} = req.params;
        let review = await Review.findById(reviewId);
        if(!review.createdBy.equals(res.locals.currUser._id)){
            req.flash("error" , "You are not the review owner");
            return res.redirect(`/listings/${id}`);
        }
        next();
}