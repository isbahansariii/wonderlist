const mongoose = require("mongoose");
const defaultImgLink =
  "https://images.unsplash.com/photo-1724069829508-26d1242d373a?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";


const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        filename: String,
        url: {
            type: String,
            default: defaultImgLink,
            set: (v) => v===""? defaultImgLink : v
        }
    },
    price: Number,
    location: String,
    country: String,

});

const Listing = new mongoose.model("Listing", listingSchema);
module.exports = Listing;