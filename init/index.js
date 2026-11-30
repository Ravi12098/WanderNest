const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/WanderNest";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
    await mongoose.connect(MONGO_URL);
}

// const initDB = async () => {
//     await Listing.deleteMany({});
//     initData.data = initData.data.map((obj) => ({
//       ...obj,
//      owner: "6ae1d3ec0baaf2315a332fa4",
//     }));
//     await Listing.insertMany(initData.data);
//     console.log("data was initialized");
// };

const categories = ["Trending", "Rooms", "Iconic Cities", "Mountains", "Castles", "Amazing Pools", "Camping", "Farms", "Arctic", "Domes", "Boats"];

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj, index) => ({
      ...obj,
      owner: "6ae1d3ec0baaf2315a332fa4",
      geometry: { type: "Point", coordinates: [77.2090, 28.6139] },
      category: categories[index % categories.length], // Har listing ko category mil jayegi
    }));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();