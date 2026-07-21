import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    first_Name:{
        type:String,
    },
    last_Name:{
        type:String,
    },
    email:{
        type:String,
        unique:true
    },
    phone:{
        type:Number
    },
    address:{
        type:String
    }
})

export const Contact = mongoose.model("Contact", contactSchema);

