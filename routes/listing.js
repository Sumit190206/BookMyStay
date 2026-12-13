const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../Schema.js");
const {isLoggedIn}= require("../middleware.js");
const flash = require("connect-flash");

const validateListing = (req,res,next)=>{
    let {error}= listingSchema.validate(req.body);
        if(error){
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400 ,errMsg);
        }
        else{
            next();
        }
};
// INDEX ROUTE 
router.get("/" ,wrapAsync( async(req,res,next) =>{
     let alllisting = await Listing.find({});
    res.render("./listings/index.ejs",   {alllisting});

    }));

 // New Route 
router.get("/new",isLoggedIn,(req,res)=>{
   
    res.render("listings/new.ejs");
})
// ADD NEW USER  create route
router.post("/",
    validateListing,
    wrapAsync( async(req,res,next) =>{
      const newlisting = new Listing(req.body.listing);
        newlisting.owner = req.user._id;
        await newlisting.save();
        req.flash("success","New Listting Created !!");
        res.redirect("/listings");
  
}));
// Specific Info 
router.get("/:id",wrapAsync( async(req,res,next)=>{
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews").populate("owner");
    if(!listing){
         req.flash("error","Listing you requested is not exist");
         return res.redirect("/listings");
    }
    res.render("./listings/show.ejs" , {listing});
    
}));



// EDIT A listing 
router.get("/:id/edit",isLoggedIn,wrapAsync( async(req,res,next) =>{
    let{id} = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
         req.flash("error","Listing you request to edited is not exist");
         return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", {listing});

}));

// UPDATE LISTING ROUTE
router.put("/:id",
    validateListing ,
    wrapAsync( async(req,res,next) =>{
        let {id} = req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});
           req.flash("success"," Listting Updated !!");
        res.redirect(`/listings/${id}`);
}));
// DELETE ROUTE 
router.delete("/:id" ,isLoggedIn,wrapAsync( async(req,res,next) =>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
     req.flash("success","Listing is Deleted !! ");
    res.redirect("/listings");
}));


module.exports = router;
