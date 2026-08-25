import api from "./api";

export const applyJob = (id, applicationData) =>
  api.post(`/jobs/${id}/apply`, applicationData);

export const getApplications = (id) =>
  api.get(`/jobs/${id}/applications`);