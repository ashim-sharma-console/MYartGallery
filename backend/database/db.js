import mongoose from "mongoose";


const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/art-page`)
        console.log("MongoDB Connected successfully")
    } catch (error) {
        console.log("MongoDB connection Failed", error)
    }
}

export default connectDB