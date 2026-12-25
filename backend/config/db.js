import mongoose from "mongoose";

const connectToDb = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    if(!MONGO_URI) throw new Error("Problem with Mongo connection string!")

    await mongoose.connect(MONGO_URI);
    console.log("Connected to Mongo successfully!");
  } catch (error) {
    console.log("Error connecting to database: ", error.message);
  }
};

export default connectToDb;
