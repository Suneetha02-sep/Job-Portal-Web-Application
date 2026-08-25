import api from "./api";

export const getJobs = () =>
  api.get("/jobs");

export const getJobById = (id) =>
  api.get(`/jobs/${id}`);

export const createJob = (jobData) =>
  api.post("/jobs", jobData);

export const updateJob = (id, jobData) =>
  api.put(`/jobs/${id}`, jobData);

export const deleteJob = (id) =>
  api.delete(`/jobs/${id}`);