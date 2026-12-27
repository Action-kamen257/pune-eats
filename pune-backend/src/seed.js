const mongoose = require("mongoose");
const Restaurant = require("./models/Restaurant");
const data = require("./data/pune_cleaned.json");
require("dotenv").config();

const importData = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);

    console.log("🟢 MongoDB Connected");

    await Restaurant.deleteMany();
    await Restaurant.insertMany(data);

    console.log("🌱 Data Imported Successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

importData();
