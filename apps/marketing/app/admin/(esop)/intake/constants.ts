import type { ContactStatus, JobApplicationStatus } from "./types";

export const CONTACT_STATUS_OPTIONS: readonly ContactStatus[] = [
  "new",
  "in-progress",
  "responded",
  "closed",
];

export const CONTACT_FILTER_OPTIONS: readonly ("all" | ContactStatus)[] = [
  "all",
  ...CONTACT_STATUS_OPTIONS,
];

export const JOB_STATUS_OPTIONS: readonly JobApplicationStatus[] = [
  "new",
  "reviewing",
  "interview-scheduled",
  "rejected",
  "hired",
];
