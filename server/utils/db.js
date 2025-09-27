const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb+srv://vhulendamashamba4_db_user:jLOYWoQyf2XoZrCv@report101.8qa969o.mongodb.net/?retryWrites=true&w=majority"
    );
    console.log("✅ Connected to MongoDB Atlas");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
