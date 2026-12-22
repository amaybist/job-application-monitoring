import type { Status } from "./constants";

export type Application = {
  id: string;
  company: string;
  role: string;
  status: Status;
  jobUrl: string | null;
  location: string | null;
  salary: number | null;
  appliedOn: string | null; // "2026-12-17"
  notes: string | null;
};

