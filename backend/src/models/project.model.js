/**
 * @file project.model.js
 * @overview Existing backend/src/models/project.model.js module retained for the final capstone release.
 * @tableOfContents Styles, module declarations, or exported interfaces
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file project.model.js
 * @overview Mongoose schema/model for AI DevSpecs software-development projects.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
    status: {
      type: String,
      enum: ["planned", "active", "completed", "archived"],
      default: "active",
    },
    tags: {
      type: [String],
      default: [],
      set: (values) =>
        [...new Set((values ?? []).map((value) => String(value).trim()).filter(Boolean))].slice(0, 12),
    },
  },
  { timestamps: true, versionKey: false },
);

export const Project = mongoose.model("Project", projectSchema);
