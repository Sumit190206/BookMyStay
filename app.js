const express = require("express");
const app = express();
const port = 3030;
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listings = require("./routes/listing.js");
const review = require("./routes/reviews.js");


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





app.use("/listings",listings);
app.use("/listings/:id/reviews",review);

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