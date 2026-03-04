import Listing from "../models/listing.js";
import axios from "axios";

export const index=async(req,res)=>{

  const { category } = req.query;

  let filter = {};
  let allListings;
  if (category){
    filter.category = category;
    allListings=await Listing.find({ category });
  }else{
    allListings=await Listing.find({});
  }
      
  if(req.headers.accept && req.headers.accept.includes("application/json")){
       return res.json(allListings);
  }

  res.render("listings/index.ejs",{allListings,selectedCategory: category || null });
}

export const renderNewForm=async(req,res)=>{
  //res.send("New route working!");
  res.render("listings/new.ejs");
}

export const showListing=async(req,res)=>{
  const {id}=req.params;
  const listing=await Listing.findById(id)
  .populate({
    path:"reviews",
    populate: {
      path: "author"
    }
  })
  .populate("owner");
   if(!listing){
    req.flash("error","listing requested does not exist!");
    return res.redirect("/listings");
   }

   if (!listing) {
    req.flash("error", "Listing requested does not exist!");
    return res.redirect("/listings");
  }
     
  res.render("listings/show.ejs",{listing,maptilerKey: process.env.MAPTILER_KEY});
  console.log(listing);
}


export const createListing = async (req, res) => {
  try {
    const url = req.file.path;
    const filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    //Geocode here
    const location = req.body.listing.location;

    const response = await axios.get(
      `https://api.maptiler.com/geocoding/${encodeURIComponent(location)}.json?key=${process.env.MAPTILER_KEY}`
    );

    if (response.data.features.length === 0) {
      req.flash("error", "Invalid location");
      return res.redirect("/listings/new");
    }

    const coordinates = response.data.features[0].center;

    newListing.geometry = {
      type: "Point",
      coordinates: coordinates
    };

    await newListing.save();

    req.flash("success", "Listing created successfully!");
    res.redirect("/listings");

  } catch (err) {
    console.error(err);
    req.flash("error", "Something went wrong");
    res.redirect("/listings/new");
  }
};


export const renderEditForm = async(req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  console.log(req.file);
  if(!listing){
    req.flash("error","listing requested does not exist!");
    return res.redirect("/listings");
  }

  let originalimageUrl = listing.image.url;
  originalimageUrl = originalimageUrl.replace("/upload","/upload/h_300,w_250")
  res.render("listings/edit.ejs",{ listing,originalimageUrl })
}

export const updateListing = async(req,res)=>{
  let {id}=req.params;
  
  let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
  

  if(typeof req.file !== "undefined"){
   let url = req.file.path;
   let filename = req.file.filename;

   listing.image = { url, filename };
   await listing.save();
  }
  
   req.flash("success","Listing updated successfully!");
   res.redirect(`/listings/${id}`);
 }

export const destroyListing = async(req,res)=>{
  let {id}=req.params;
  let deletedListing=await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success","Listing deleted successfully");
  res.redirect("/listings");
}

