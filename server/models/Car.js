import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types; // ✅ Capital O

const carSchema = new mongoose.Schema({
    owner: { type: ObjectId, ref: "User" },   // reference to User
    brand: { type: String, required: true },
    model: { type: String, required: true },
    image: { type: String, required: true },
    year: { type: Number, required: true },
    category: { type: String, required: true },
    seating_capacity: { type: Number, required: true },
    Fuel_type: { type: String, required: true },        // ⚠️ Shouldn’t this be String? ("Petrol", "Diesel")
    transmission: { type: String, required: true },     // ⚠️ Same (e.g., "Manual", "Automatic")
    pricePerDay: { type: Number, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

const Car = mongoose.model("Car", carSchema);

export default Car;
