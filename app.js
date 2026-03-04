import "dotenv/config";

//console.log(process.env.SECRET);

import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import methodOverride from "method-Override";
import ejsMate from "ejs-mate";
import ExpressError  from "./utils/ExpressError.js";

import reviewRouter from "./routes/review.js";
import listingRouter from "./routes/listing.js";
import userRouter from "./routes/users.js";

import session from "express-session";
import MongoStore from "connect-mongo";

import flash from "connect-flash";
import passport  from "passport";
import LocalStratergy from "passport-local";
import User from "./models/user.js";
const dburl = process.env.ATLASDB_URL;

const app = express();

const store = MongoStore.create({
  mongoUrl: dburl,
  crypto:{
    secret: process.env.SECRET,
  },
  touchAfter: 24 *3600,
});

store.on("error",() => {
  console.log("ERROR IN MONGO SESSION STORE",err);
});

const sessionoptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie:{
    expires: Date.now() + 1000*60*60*24*7,
    maxAge: 7*24*60*60*1000,
    httpOnly: true,
  },
};



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



async function main() {
  await mongoose.connect(dburl);
  console.log("DB is connected");
}

main().then(()=>{
  console.log("connected to DB");
})
.catch((err)=>{
  console.log(err);
});

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.set("view engine","ejs");
app.use(express.static(path.join(process.cwd(),"public")));
app.use(express.json());

//app.get("/",(req,res) =>{
  //res.send("Hii, I am root");
//});


app.use(session(sessionoptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStratergy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next) => {
  res.locals.success = req.flash("success");  
  res.locals.error = req.flash("error");  
  res.locals.currUser = req.user;
  console.log(res.locals.success);
  next();
});


app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);


//privacy page
app.get("/privacy",(req,res)=>{
  res.render("privacy");
});

//terms page
app.get("/terms",(req,res)=>{
  res.render("terms");
});


app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

app.use((err,req,res,next)=>{
  let {statusCode=500,message="something went wrong"} = err;
  
  res.status(statusCode).render("error.ejs",{message});
})

app.listen(8080, () => {
  console.log("App is listening on port 8080");
});
