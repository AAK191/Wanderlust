import Listing from "./models/listing.js";
import { listingSchema } from "./schema.js";
import ExpressError  from "./utils/ExpressError.js";
import Review from "./models/review.js";
import { reviewSchema } from "./schema.js";

export const isLoggedIn = (req,res,next) =>{
    if(!req.isAuthenticated()){
           req.session.redirectUrl = req.originalUrl;
           req.flash("error","you must be logged in to create listing!");
           return res.redirect("/login");
    }
  next();
};


export const saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
      res.locals.redirectUrl = req.session.redirectUrl;
    } 
    next();
}


//server side validation for the changing the js so that others dont change it through hopscotch
export const isOwner = async(req,res,next) =>{
   let {id}=req.params;
   let listing = await Listing.findById(id);

    if(!listing.owner._id.equals(res.locals.currUser._id)){
    req.flash("error","You are not the owner of this listing");
    return res.redirect(`/listings/${id}`);
  }
  next();
}

//forreviews to bee delted by only itself 
export const isReviewAuthor = async(req,res,next)=>{
   let {id, reviewId} = req.params;
   let review = await Review.findById(reviewId);

   if(!review){
     req.flash("error","Review not found!");
     return res.redirect(`/listings/${id}`);
   }

   if(!review.author.equals(req.user._id)){
     req.flash("error","You are not the author of this review");
     return res.redirect(`/listings/${id}`);
   }

   next();
}

//validation middleware from the server side using joi schema
export const validateListing=(req,res,next)=>{
     let {error}=listingSchema.validate(req.body);
    
    if(error){
      let errMsg=error.details.map((el)=>el.message).join(",");
      throw new ExpressError(400,errMsg);
    }
    next();
}

export const validateReview=(req,res,next)=>{
     let {error}=reviewSchema.validate(req.body);
    
    if(error){
      let errMsg=error.details.map((el)=>el.message).join(",");
      throw new ExpressError(400,errMsg);
    }
    next();
}
