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

export const mockApplications: Application[] = [
  { id: "1", company: "Google", role: "Frontend Engineer", status: "interview", jobUrl: "https://careers.google.com", location: "Bengaluru", salary: 2400000, appliedOn: "2026-12-10", notes: "Phone screen done" },
  { id: "2", company: "Razorpay", role: "Full Stack Developer", status: "applied", jobUrl: null, location: "Remote", salary: 1800000, appliedOn: "2026-12-12", notes: null },
  { id: "3", company: "Swiggy", role: "Software Engineer", status: "offer", jobUrl: null, location: "Bengaluru", salary: 2000000, appliedOn: "2026-11-28", notes: "Offer expires in 7 days" },
  { id: "4", company: "Zomato", role: "React Developer", status: "rejected", jobUrl: null, location: "Gurugram", salary: null, appliedOn: "2026-11-20", notes: null },
  { id: "5", company: "Atlassian", role: "Frontend Engineer", status: "wishlist", jobUrl: "https://atlassian.com/careers", location: "Remote", salary: null, appliedOn: null, notes: "Apply next week" },
  { id: "6", company: "CRED", role: "Web Developer", status: "applied", jobUrl: null, location: "Bengaluru", salary: 1600000, appliedOn: "2026-12-14", notes: null },
  { id: "7", company: "Freshworks", role: "Software Engineer", status: "interview", jobUrl: null, location: "Chennai", salary: 1700000, appliedOn: "2026-12-05", notes: "Technical round on Friday" },
  { id: "8", company: "Paytm", role: "Frontend Developer", status: "rejected", jobUrl: null, location: "Noida", salary: null, appliedOn: "2026-11-15", notes: null },
]