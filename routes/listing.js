import express from "express";
const router = express.Router();
import wrapAsync  from "../utils/wrapAsync.js";
import Listing from "../models/listing.js";
import { isLoggedIn,isOwner,validateListing} from "../middleware.js";
import * as listingController from "../controllers/listings.js";

//used to parse the file choosen and stored in the file named uploads created using multer and stored their
//now it has become the internal storage it will be fascarde so to clear we use cloud 
//commonly used free one sare cloudinary
//1).env file is created to store credentials 
//2) it cannot accquired directly so we use "dotenv"
//3)npm i dotenv
//4)require dotenv in app.js

//TO STORE FILES IN CLODINARY
//1)npm i cloudinary multer-storage-cloudinary 

import { storage } from "../cloudConfig.js";5

import multer from "multer";
//this is for multer and cloudinary
const upload = multer({ storage });

//this is for only multer
//const upload = multer({ dest: 'uploads/' });

//combing index-route and create-route
router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single('image'),
    validateListing,
    wrapAsync(listingController.createListing)
);


//new route
router.get("/new",isLoggedIn,wrapAsync(listingController.renderNewForm));

//combine= show and update route
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn,isOwner,upload.single('image'),validateListing,wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));


//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));


export default router;

