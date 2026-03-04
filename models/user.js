import mongoose from 'mongoose';
const Schema=mongoose.Schema;

import passportLocalMongooseImport from "passport-local-mongoose";
const passportLocalMongoose=passportLocalMongooseImport.default || passportLocalMongooseImport;

const userSchema = new Schema({
    email: {
        type: String,
        required: true
    }
})

userSchema.plugin(passportLocalMongoose);

export default  mongoose.model("User", userSchema);