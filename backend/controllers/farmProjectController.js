const mongoose = require("mongoose");
const Farm = require("../models/Farm");
const FarmProject = require("../models/FarmProject");

// ========================================
// CREATE FARM PROJECT
// ========================================

const createFarmProject = async (req, res) => {
  try {
    const { farmId, name, type, customType, startDate, status, notes } =
      req.body;

    if (!farmId || !name || !type) {
      return res.status(400).json({
        message: "Please provide the farm, project name, and project type.",
      });
    }

    if (!mongoose.isValidObjectId(farmId)) {
      return res.status(400).json({
        message: "Invalid farm ID.",
      });
    }

    if (type === "Other" && !customType?.trim()) {
      return res.status(400).json({
        message: "Please describe your project type.",
      });
    }

    const farm = await Farm.findOne({
      _id: farmId,
      owner: req.farmer._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found.",
      });
    }

    const project = await FarmProject.create({
      farm: farm._id,
      user: req.farmer._id,
      name,
      type,
      customType: type === "Other" ? customType.trim() : "",
      startDate,
      status,
      notes,
    });

    return res.status(201).json({
      message: "Farm project created successfully!",
      project,
    });
  } catch (error) {
    console.error("Create farm project error:", error.message);

    return res.status(500).json({
      message: "Server error while creating farm project.",
    });
  }
};

// ========================================
// GET PROJECTS FOR A FARM
// ========================================

const getFarmProjects = async (req, res) => {
  try {
    const { farmId } = req.params;

    if (!mongoose.isValidObjectId(farmId)) {
      return res.status(400).json({
        message: "Invalid farm ID.",
      });
    }

    const farm = await Farm.findOne({
      _id: farmId,
      owner: req.farmer._id,
    });

    if (!farm) {
      return res.status(404).json({
        message: "Farm not found.",
      });
    }

    const projects = await FarmProject.find({
      farm: farm._id,
      user: req.farmer._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get farm projects error:", error.message);

    return res.status(500).json({
      message: "Server error while retrieving farm projects.",
    });
  }
};

// ========================================
// UPDATE FARM PROJECT
// ========================================

const updateFarmProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const allowedFields = [
      "name",
      "type",
      "customType",
      "startDate",
      "status",
      "notes",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.type && updates.type !== "Other") {
      updates.customType = "";
    }

    if (
      updates.type === "Other" &&
      !updates.customType?.trim() &&
      !req.body.customType?.trim()
    ) {
      return res.status(400).json({
        message: "Please describe your project type.",
      });
    }

    const project = await FarmProject.findOneAndUpdate(
      {
        _id: projectId,
        user: req.farmer._id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!project) {
      return res.status(404).json({
        message: "Farm project not found.",
      });
    }

    return res.status(200).json({
      message: "Farm project updated successfully!",
      project,
    });
  } catch (error) {
    console.error("Update farm project error:", error.message);

    return res.status(400).json({
      message: "Unable to update farm project. Please check the details.",
    });
  }
};

// ========================================
// DELETE FARM PROJECT
// ========================================

const deleteFarmProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const project = await FarmProject.findOneAndDelete({
      _id: projectId,
      user: req.farmer._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Farm project not found.",
      });
    }

    return res.status(200).json({
      message: "Farm project deleted successfully.",
    });
  } catch (error) {
    console.error("Delete farm project error:", error.message);

    return res.status(500).json({
      message: "Server error while deleting farm project.",
    });
  }
};

module.exports = {
  createFarmProject,
  getFarmProjects,
  updateFarmProject,
  deleteFarmProject,
};
