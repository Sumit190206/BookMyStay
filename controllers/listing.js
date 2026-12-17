const Listing = require("../models/listing");
const flash = require("connect-flash");
module.exports.index = async(req,res,next) =>{
     let alllisting = await Listing.find({});
    res.render("./listings/index.ejs",   {alllisting});

    };
module.exports.renderNewForm = (req,res)=>{
   
    res.render("listings/new.ejs");
};

module.exports.addNewUser = async(req,res,next) =>{
      const newlisting = new Listing(req.body.listing);
        newlisting.owner = req.user._id;
        await newlisting.save();
        req.flash("success","New Listting Created !!");
        res.redirect("/listings");
  
};
module.exports.showRoute  =  async(req,res,next)=>{
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({
            path: "reviews",
            populate: {
                path: "createdBy"
            }
        }).populate("owner");
    if(!listing){
         req.flash("error","Listing you requested is not exist");
         return res.redirect("/listings");
    }
    res.render("./listings/show.ejs" , {listing});
    
};

module.exports.editRoute = async(req,res,next) =>{
    let{id} = req.params;
    const listing = await Listing.findById(id);
     if(!listing){
         req.flash("error","Listing you request to edited is not exist");
         return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", {listing});

};
module.exports.updateRoute= async(req,res,next) =>{
        let {id} = req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});
           req.flash("success"," Listting Updated !!");
        res.redirect(`/listings/${id}`);
};
module.exports.deleteRoute = async(req,res,next) =>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
     req.flash("success","Listing is Deleted !! ");
    res.redirect("/listings");
};

