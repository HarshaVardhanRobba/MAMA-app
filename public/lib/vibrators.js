// lib/validators.js
import { z } from "zod";

export const projectFormSchema = z.object({
  name: z.string()
    .min(1, "Project name is required")
    .max(50, "Project name must be 50 characters or less"),

  key: z.string()
    .min(1, "Project key is required")
    .max(100, "Project key must be 100 characters or less"),

  description: z.string().optional(),
});

export const sprintFormSchema = z.object({
  name: z.string()
    .min(1, "Sprint name is required")
    .max(100, "Sprint name must be 100 characters or less"),

  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid start date",
  }),

  endDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid end date",
  }),
}).refine((data) => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  return start <= end;
}, {
  message: "End date must be after start date",
  path: ["endDate"],
});

export const IssueSchema = z.object({
  title: z.string().min(1, "Issue title is required").max(100, "Issue title must be 100 characters or less"),
  // assigneeId: z.string().cuid("select proper assignee").optional(),
  description: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "urgent"], { required_error: "Priority is required" }),
});