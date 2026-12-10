
const express = require("express");
const router = express.Router();

const {
  createIncident,
  getAllIncidents,
  updateIncident
} = require("../services/incidentService");

const validSeverities = ["P1", "P2", "P3"];
const validStatuses = ["OPEN", "INVESTIGATING", "RESOLVED"];

router.post("/", (req, res) => {
  const { title, description, severity } = req.body;

  if (!title || !description || !validSeverities.includes(severity)) {
    return res.status(400).json({
      error: "Title, description and valid severity are required"
    });
  }

  const incident = createIncident({
    title,
    description,
    severity
  });

  res.status(201).json({
    message: "Incident created successfully",
    incident
  });
});

router.get("/", (req, res) => {
  res.json({
    total: getAllIncidents().length,
    incidents: getAllIncidents()
  });
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Invalid incident ID" });
  }

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid incident status" });
  }

  const incident = updateIncident(id, { status });

  if (!incident) {
    return res.status(404).json({ error: "Incident not found" });
  }

  res.json({
    message: "Incident updated successfully",
    incident
  });
});

module.exports = router;
