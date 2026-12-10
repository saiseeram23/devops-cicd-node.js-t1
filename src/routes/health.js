
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "OpsDesk",
    timestamp: new Date().toISOString()
  });
});

router.get("/ready", (req, res) => {
  res.status(200).json({
    status: "ready",
    message: "OpsDesk is ready to receive traffic"
  });
});

module.exports = router;
