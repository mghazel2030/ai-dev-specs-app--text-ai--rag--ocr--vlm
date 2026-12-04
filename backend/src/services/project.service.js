/**
 * @file project.service.js
 * @overview Existing backend/src/services/project.service.js module retained for the final capstone release.
 * @tableOfContents listProjects(...); createProject(...); getProjectById(...); updateProject(...); deleteProject(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file project.service.js
 * @overview Persistence/business layer for project CRUD operations.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
import mongoose from "mongoose";
import { Project } from "../models/project.model.js";

export async function listProjects() {
  return Project.find().sort({ updatedAt: -1 }).lean();
}

export async function createProject(input) {
  return Project.create(input);
}

export async function getProjectById(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Project.findById(id).lean();
}

export async function updateProject(id, input) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Project.findByIdAndUpdate(id, input, {
    new: true,
    runValidators: true,
  }).lean();
}

export async function deleteProject(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Project.findByIdAndDelete(id).lean();
}
