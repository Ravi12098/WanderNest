require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

async function updateGeo() {
  await mongoose.connect("mongodb://127.0.0.1:27017/WanderNest");
  const listings = await Listing.find({});

  for (let listing of listings) {
    if (!listing.geometry || !listing.geometry.coordinates || listing.geometry.coordinates.length < 2) {
      let res = await geocodingClient
        .forwardGeocode({ query: listing.location, limit: 1 })
        .send();

      if (res.body.features.length > 0) {
        listing.geometry = res.body.features[0].geometry;
        await listing.save();
        console.log(`Updated: ${listing.title} -> ${listing.location}`);
      }
    }
  }
  console.log("Done!");
  mongoose.connection.close();
}

updateGeo();