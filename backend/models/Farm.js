const mongoose = require("mongoose");

const farmSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      required: true,
      enum: [
        "Mixed Farming",
        "Crop Farming",
        "Livestock Farming",
        "Poultry Farming",
        "Vegetable Farming",
        "Other",
      ],
    },

    size: {
      type: Number,
      required: true,
      min: 0,
    },

    sizeUnit: {
      type: String,
      default: "hectares",
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Farm", farmSchema);
