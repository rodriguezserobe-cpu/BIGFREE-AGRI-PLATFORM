const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createProjectRecord,
  getProjectRecords,
  updateProjectRecord,
  deleteProjectRecord,
} = require("../controllers/projectRecordController");

router.use(authMiddleware);

// Create a record for a project
router.post("/project/:projectId", createProjectRecord);

// Get all records for a project
router.get("/project/:projectId", getProjectRecords);

// Update a record
router.put("/:recordId", updateProjectRecord);

// Delete a record
router.delete("/:recordId", deleteProjectRecord);

module.exports = router;
