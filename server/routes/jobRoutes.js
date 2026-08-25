const express = require("express");

const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

const {
  applyJob,
  getApplications
} = require("../controllers/applicationController");

const router = express.Router();

router.route("/")
  .get(getJobs)
  .post(createJob);

router.route("/:id")
  .get(getJobById)
  .put(updateJob)
  .delete(deleteJob);

router.post(
  "/:id/apply",
  applyJob
);

router.get(
  "/:id/applications",
  getApplications
);

module.exports = router;