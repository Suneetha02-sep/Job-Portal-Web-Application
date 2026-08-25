const express = require("express");

const {
  applyJob,
  getApplications
} = require("../controllers/applicationController");

const router = express.Router();

router.post("/:id/apply", applyJob);

router.get(
  "/:id/applications",
  getApplications
);

module.exports = router;