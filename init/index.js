import mongoose from 'mongoose';
import initdata from "./data.js";
import Listing from "../models/listing.js";

main().then(()=>{
  console.log("connected to DB");
})
.catch((err)=>{
  console.log(err);
});

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
  console.log("DB is connected");
}

const initDB=async()=>{
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj) => ({ ...obj,owner: "699eca0b8a39aa08b111e18d"}));
    await Listing.insertMany(initdata.data);
    console.log("DB initialized with sample data");
}

initDB();