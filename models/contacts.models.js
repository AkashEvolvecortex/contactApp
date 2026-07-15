const mongoose = require("mongoose");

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
    }
})

const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;