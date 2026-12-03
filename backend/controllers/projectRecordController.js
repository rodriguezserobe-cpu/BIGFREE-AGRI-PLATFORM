const mongoose = require("mongoose");
const FarmProject = require("../models/FarmProject");
const ProjectRecord = require("../models/ProjectRecord");

// ========================================
// CREATE PROJECT RECORD
// ========================================

const createProjectRecord = async (req, res) => {
  try {
    const { projectId } = req.params;
    const {
      recordType,
      title,
      date,
      quantity,
      unit,
      amount,
      partyName,
      description,
      notes,
    } = req.body;

    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    if (!recordType || !title?.trim()) {
      return res.status(400).json({
        message: "Please provide the record type and title.",
      });
    }

    const project = await FarmProject.findOne({
      _id: projectId,
      user: req.farmer._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Farm project not found.",
      });
    }

    const record = await ProjectRecord.create({
      project: project._id,
      farm: project.farm,
      user: req.farmer._id,
      recordType,
      title: title.trim(),
      date,
      quantity,
      unit,
      amount,
      partyName,
      description,
      notes,
    });

    return res.status(201).json({
      message: "Project record created successfully.",
      record,
    });
  } catch (error) {
    console.error("Create project record error:", error.message);

    return res.status(400).json({
      message: "Unable to create project record. Please check the details.",
    });
  }
};

// ========================================
// GET RECORDS FOR A PROJECT
// ========================================

const getProjectRecords = async (req, res) => {
  try {
    const { projectId } = req.params;

    if (!mongoose.isValidObjectId(projectId)) {
      return res.status(400).json({
        message: "Invalid project ID.",
      });
    }

    const project = await FarmProject.findOne({
      _id: projectId,
      user: req.farmer._id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Farm project not found.",
      });
    }

    const records = await ProjectRecord.find({
      project: project._id,
      user: req.farmer._id,
    }).sort({ date: -1, createdAt: -1 });

    return res.status(200).json({
      count: records.length,
      records,
    });
  } catch (error) {
    console.error("Get project records error:", error.message);

    return res.status(500).json({
      message: "Server error while retrieving project records.",
    });
  }
};

// ========================================
// UPDATE PROJECT RECORD
// ========================================

const updateProjectRecord = async (req, res) => {
  try {
    const { recordId } = req.params;

    if (!mongoose.isValidObjectId(recordId)) {
      return res.status(400).json({
        message: "Invalid record ID.",
      });
    }

    const allowedFields = [
      "recordType",
      "title",
      "date",
      "quantity",
      "unit",
      "amount",
      "partyName",
      "description",
      "notes",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.title !== undefined) {
      updates.title = updates.title.trim();
    }

    const record = await ProjectRecord.findOneAndUpdate(
      {
        _id: recordId,
        user: req.farmer._id,
      },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!record) {
      return res.status(404).json({
        message: "Project record not found.",
      });
    }

    return res.status(200).json({
      message: "Project record updated successfully.",
      record,
    });
  } catch (error) {
    console.error("Update project record error:", error.message);

    return res.status(400).json({
      message: "Unable to update project record. Please check the details.",
    });
  }
};

// ========================================
// DELETE PROJECT RECORD
// ========================================

const deleteProjectRecord = async (req, res) => {
  try {
    const { recordId } = req.params;

    if (!mongoose.isValidObjectId(recordId)) {
      return res.status(400).json({
        message: "Invalid record ID.",
      });
    }

    const record = await ProjectRecord.findOneAndDelete({
      _id: recordId,
      user: req.farmer._id,
    });

    if (!record) {
      return res.status(404).json({
        message: "Project record not found.",
      });
    }

    return res.status(200).json({
      message: "Project record deleted successfully.",
    });
  } catch (error) {
    console.error("Delete project record error:", error.message);

    return res.status(500).json({
      message: "Server error while deleting project record.",
    });
  }
};

module.exports = {
  createProjectRecord,
  getProjectRecords,
  updateProjectRecord,
  deleteProjectRecord,
};
