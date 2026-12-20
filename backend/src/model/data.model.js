import mongoose from "mongoose";

const dataSchema = new mongoose.Schema(
  {
    registerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register",
      required: true,
    },
    letterNumber: {
      type: Number,
      required: false,
    },
    serialNumber: {
      type: Number,
      required: false,
    },
    data: {
      type: Object,
      default: {},
    },
    systemIP: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Data = mongoose.model("Data", dataSchema);
