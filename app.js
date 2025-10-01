const express = require("express");
const mongoose = require("mongoose");
const Listing = require("./model/listings.js");
const methodOverride = require("method-override");
const ejsMate = require('ejs-mate');
const path = require("path");

const app = express();
const port = 8080;

// middlewears
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.engine("ejs", ejsMate);


// mongodb connection
const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlist"

main()
    .then( ()=>console.log("Connection Established successfully.") )
    .catch( err=>console.log(err) )

async function main() {
    await mongoose.connect(MONGO_URL);
}

// index route
app.get("/listings", async (req, res)=>{
    const listings = await Listing.find({});
    res.render("./listings/index.ejs", {listings});
})

// add /new route
app.get("/listings/new", (req, res)=>{
    res.render("./listings/new.ejs");
})

// show / read route
app.get("/listings/:id", async(req, res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("./listings/show.ejs", {listing})
})

// create listing route
app.post("/listings", async (req, res)=>{
    let {listing} = req.body;
    const listing1 = new Listing(listing)
    await listing1.save()

    res.redirect("/listings");
})

// edit listing
app.get("/listings/:id/edit", async(req, res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("./listings/edit.ejs", {listing});
})

// update route
app.put("/listings/:id", async(req, res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, req.body.listing, {runValidators: true})
    res.redirect(`/listings/${id}`)
})

// delete all route
app.delete("/listings", async(req, res)=>{
    await Listing.deleteMany({});
    res.redirect("/listings")
})

// delete route
app.delete("/listings/:id", async(req, res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings")
})

// root route
app.get("/", (req, res)=>{
    res.send("Root is working.")
})

// middleware - error handling
app.use((req, res)=>{
    res.render("./listings/error.ejs");
})

app.listen(port, ()=>{
    console.log(`App is listening on port ${port}`)
});