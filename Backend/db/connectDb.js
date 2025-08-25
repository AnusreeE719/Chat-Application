import mongoose from "mongoose";

const connectDb = async () => {
	try {
		await mongoose.connect(process.env.MONGO_DB_URI);
		console.log("Database Connected");
	} catch (error) {
		console.log("Error connecting to database", error.message);
	}
};

export default connectDb;