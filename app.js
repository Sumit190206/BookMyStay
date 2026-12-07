const express = require("express");
const app = express();
const port = 3030;
const path = require("path");
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("./Schema.js");
const Review = require("./models/review.js");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname,"views"));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
// DATABASE CONNECTION
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')    
}
main().then((res)=>{
    console.log("Database Connected");
}).catch(err=>{
    console.log(err);
})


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


const validateReview = (req,res,next)=>{
    let {error}= reviewSchema.validate(req.body);
        if(error){
            console.log(error);
            let errMsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400 ,errMsg);
        }
        else{
            next();
        }
};

// review routes

//  Post Review Route
app.post("/listings/:id/reviews" ,validateReview, wrapAsync(async(req,res)=>{
    let listing = await Listing.findById(req.params.id );
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    res.redirect(`/listings/${listing._id}`);
}));
// Delete review rout
app.delete("/listings/:id/reviews/:reviewId" , wrapAsync(async(req,res) =>{
    let {id,reviewId} = req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
}));
// app.get("/",(req,res)=>{
//     res.send("Working");
// });
// app.get("/testlisting",async (req,res)=>{
//     let sample = new Listing({
//         title : "My new Villa",
//         description : "By the beach",
//         price : 2000,
//         location : "pune",
//         country : "India"
//     });
//     await sample.save();
//     console.log("Saved");
//     res.send("Successful testing");
// })


// Index route 
app.get("/listings" ,wrapAsync( async(req,res,next) =>{
     let alllisting = await Listing.find({});
    res.render("./listings/index.ejs",   {alllisting});

    }));
    // New Route 
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
})
// ADD NEW USER  create route
app.post("/listings",
    validateListing,
    wrapAsync( async(req,res,next) =>{
      const newlisting = new Listing(req.body.listing);
        await newlisting.save();
        console.log(newlisting);
        res.redirect("/listings");
  
}));
// Specific Info 
app.get("/listings/:id",wrapAsync( async(req,res,next)=>{
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("./listings/show.ejs" , {listing});
    
}));

// EDIT A listing 
app.get("/listings/:id/edit",wrapAsync( async(req,res,next) =>{
    let{id} = req.params;
    const listing = await Listing.findById(id);
    
    res.render("listings/edit.ejs", {listing});

}));

// UPDATE QUERY
app.put("/listings/:id",
    validateListing ,
    wrapAsync( async(req,res,next) =>{
        let {id} = req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});
        res.redirect(`/listings/${id}`);
}));
app.delete("/listings/:id" ,wrapAsync( async(req,res,next) =>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
}));
app.all("/{*splat}" , (req,res,next)=>{
    next(new ExpressError(404,"Page not found!!"));
})

app.use((err,req,res,next)=>{
    let{statusCode=500, message="Something Went Worng" } = err;
    res.status(statusCode).render("error.ejs" ,{message});
})
app.listen(port,()=>{
    console.log("app working");
})