
const express = require("express");
const router = express.Router();

const { getAllIncidents } = require("../services/incidentService");

router.get("/", (req, res) => {
  const incidents = getAllIncidents();

  res.json({
    totalIncidents: incidents.length,
    openIncidents: incidents.filter(i => i.status === "OPEN").length,
    investigatingIncidents: incidents.filter(i => i.status === "INVESTIGATING").length,
    resolvedIncidents: incidents.filter(i => i.status === "RESOLVED").length,
    criticalIncidents: incidents.filter(i => i.severity === "P1").length
  });
});

module.exports = router;
