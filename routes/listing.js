const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../Schema.js");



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
router.get("/new",(req,res)=>{
    res.render("listings/new.ejs");
})
// ADD NEW USER  create route
router.post("/",
    validateListing,
    wrapAsync( async(req,res,next) =>{
      const newlisting = new Listing(req.body.listing);
        await newlisting.save();
        console.log(newlisting);
        res.redirect("/listings");
  
}));
// Specific Info 
router.get("/:id",wrapAsync( async(req,res,next)=>{
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("./listings/show.ejs" , {listing});
    
}));



// EDIT A listing 
router.get("/:id/edit",wrapAsync( async(req,res,next) =>{
    let{id} = req.params;
    const listing = await Listing.findById(id);
    
    res.render("listings/edit.ejs", {listing});

}));

// UPDATE LISTING ROUTE
router.put("/:id",
    validateListing ,
    wrapAsync( async(req,res,next) =>{
        let {id} = req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});
        res.redirect(`/listings/${id}`);
}));
// DELETE ROUTE 
router.delete("/:id" ,wrapAsync( async(req,res,next) =>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
}));


module.exports = router;
