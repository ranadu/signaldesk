export const STATUS_OPTIONS = [
  "INVESTIGATING",
  "IDENTIFIED",
  "MONITORING",
  "RESOLVED",
] as const;

export const SEVERITY_OPTIONS = [
  "SEV_1",
  "SEV_2",
  "SEV_3",
  "SEV_4",
] as const;

export type StatusValue = (typeof STATUS_OPTIONS)[number];
export type SeverityValue = (typeof SEVERITY_OPTIONS)[number];

export const statusLabelMap: Record<StatusValue, string> = {
  INVESTIGATING: "Investigating",
  IDENTIFIED: "Identified",
  MONITORING: "Monitoring",
  RESOLVED: "Resolved",
};

export const severityLabelMap: Record<SeverityValue, string> = {
  SEV_1: "SEV-1",
  SEV_2: "SEV-2",
  SEV_3: "SEV-3",
  SEV_4: "SEV-4",
};