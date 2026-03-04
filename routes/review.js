import express from "express";
const router = express.Router({mergeParams: true});
import wrapAsync  from "../utils/wrapAsync.js";
import { isLoggedIn, isReviewAuthor, validateReview } from "../middleware.js";

import * as reviewController from "../controllers/reviews.js";

//review post route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

//review del route
router.delete("/:reviewid",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

export default router;

