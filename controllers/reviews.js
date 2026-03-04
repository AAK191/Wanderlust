import Listing from "../models/listing.js";
import Review from "../models/review.js";

export const createReview = async(req,res)=>{
  let {id}=req.params;

  const listing=await Listing.findById(id);
  const newReview=new Review(req.body.review);
  newReview.author = req.user._id;

  listing.reviews.push(newReview);
  await newReview.save();
  await listing.save();
  req.flash("success","New Review added successfully!");
  res.redirect(`/listings/${id}`);
}

export const destroyReview = async (req,res)=>{
  let {id,reviewid}=req.params;
  await Listing.findByIdAndUpdate(id,{
    $pull:{
      reviews:reviewid
    }
  })
  await Review.findByIdAndDelete(reviewid);
  req.flash("success","Review deleted successfully!");
  res.redirect(`/listings/${id}`);
}