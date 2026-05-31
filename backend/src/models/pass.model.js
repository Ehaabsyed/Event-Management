import mongoose from "mongoose";

const passSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      trim: true,
    },
    qrCode: {
      type: String,
    },

    ticketId: {
      type: String,
      required: true,
      unique: true,
    },

    eventName: {
      type: String,
      required: true,
      trim: true,
    },

    eventDate: {
      type: Date,
      required: true,
    },

    eventTime: {
      type: String, 
      required: true,
    },

    location: {
      type: String, 
      required: true,
      trim: true,
    },

    city: {
      type: String, 
      required: true,
      trim: true,
    },
    used:{
      type: Boolean,
      default: false
    },
    usedAt:{
      type: Date
    }
  },
  { timestamps: true }
);

const Pass = mongoose.model("Pass", passSchema);
export default Pass;
