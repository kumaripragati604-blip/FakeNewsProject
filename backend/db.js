const mongoose = require('mongoose');

const dbURI = "mongodb+srv://Pragati:pra3376@@cluster0.08arnwy.mongodb.net/?appName=Cluster0";

const connectDB = async () => {
  try {
    await mongoose.connect(dbURI);
    console.log("MongoDB Connected... ✅");
  } catch (err) {
    console.error("Database connection failed ❌", err.message);
    process.exit(1); // app will close if there is error
  }
};

module.exports = connectDB;