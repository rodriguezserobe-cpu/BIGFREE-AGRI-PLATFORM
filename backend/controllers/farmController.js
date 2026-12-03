const mongoose = require("mongoose");
const Farm = require("../models/Farm");

// ========================================
// CREATE FARM
// ========================================

const createFarm = async (req, res) => {
  try {
    const { name, location, type, size, sizeUnit } = req.body;

    if (!name || !location || !type || size === undefined || size === "") {
      return res.status(400).json({
        message: "Please provide all required farm details.",
      });
    }

    const farm = await Farm.create({
      owner: req.farmer._id,
      name,
      location,
      type,
      size,
      sizeUnit: sizeUnit || "hectares",
    });

    return res.status(201).json({
      message: "Farm created successfully!",
      farm,
    });
  } catch (error) {
    console.error("Create farm error:", error.message);

    return res.status(500).json({
      message: "Server error while creating farm.",
    });
  }
};

// ========================================
// GET ALL FARMS
// ========================================

const getFarms = async (req, res) => {
  try {
    const farms = await Farm.find({
      owner: req.farmer._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: farms.length,
      farms,
    });
  } catch (error) {
    console.error("Get farms error:", error.message);

    return res.status(500).json({
      message: "Server error while retrieving farms.",
    });
  }
};

// ========================================
// GET SINGLE FARM
// ========================================

const getFarmById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid farm ID.",
      });
    }

    const farm = await Farm.findOne({
      _id: req.params.id,
      owner: req.farmer._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found.",
      });
    }

    return res.status(200).json({ farm });
  } catch (error) {
    console.error("Get farm error:", error.message);

    return res.status(500).json({
      message: "Server error while retrieving farm.",
    });
  }
};

// ========================================
// UPDATE FARM
// ========================================

const updateFarm = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid farm ID.",
      });
    }

    const allowedFields = ["name", "location", "type", "size", "sizeUnit"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid farm details provided for updating.",
      });
    }

    const farm = await Farm.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.farmer._id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found.",
      });
    }

    return res.status(200).json({
      message: "Farm updated successfully!",
      farm,
    });
  } catch (error) {
    console.error("Update farm error:", error.message);

    return res.status(400).json({
      message: "Unable to update farm. Please check the details.",
    });
  }
};

// ========================================
// DELETE FARM
// ========================================

const deleteFarm = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid farm ID.",
      });
    }

    const farm = await Farm.findOneAndDelete({
      _id: req.params.id,
      owner: req.farmer._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found.",
      });
    }

    return res.status(200).json({
      message: "Farm deleted successfully.",
    });
  } catch (error) {
    console.error("Delete farm error:", error.message);

    return res.status(500).json({
      message: "Server error while deleting farm.",
    });
  }
};

module.exports = {
  createFarm,
  getFarms,
  getFarmById,
  updateFarm,
  deleteFarm,
};
