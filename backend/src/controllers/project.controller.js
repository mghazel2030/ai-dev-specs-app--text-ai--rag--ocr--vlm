/**
 * @file project.controller.js
 * @overview Existing backend/src/controllers/project.controller.js module retained for the final capstone release.
 * @tableOfContents validationFailure(...); listProjectsController(...); createProjectController(...); getProjectController(...); updateProjectController(...); deleteProjectController(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file project.controller.js
 * @overview HTTP controllers for MongoDB-backed project-management endpoints.
 * @author M. Ghazel
 * @updated 2026-10-05
 */
import * as projectService from "../services/project.service.js";
import { validateProjectInput } from "../validators/project.validator.js";

function validationFailure(res, errors) {
  return res.status(400).json({
    success: false,
    error: { code: "VALIDATION_ERROR", message: "Invalid project payload.", details: errors },
  });
}

export async function listProjectsController(_req, res, next) {
  try {
    res.json({ success: true, data: await projectService.listProjects() });
  } catch (error) { next(error); }
}

export async function createProjectController(req, res, next) {
  try {
    const errors = validateProjectInput(req.body);
    if (errors.length) return validationFailure(res, errors);
    const project = await projectService.createProject(req.body);
    return res.status(201).json({ success: true, data: project });
  } catch (error) { return next(error); }
}

export async function getProjectController(req, res, next) {
  try {
    const project = await projectService.getProjectById(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: { code: "PROJECT_NOT_FOUND", message: "Project not found." } });
    return res.json({ success: true, data: project });
  } catch (error) { return next(error); }
}

export async function updateProjectController(req, res, next) {
  try {
    const errors = validateProjectInput(req.body, { partial: true });
    if (errors.length) return validationFailure(res, errors);
    const project = await projectService.updateProject(req.params.id, req.body);
    if (!project) return res.status(404).json({ success: false, error: { code: "PROJECT_NOT_FOUND", message: "Project not found." } });
    return res.json({ success: true, data: project });
  } catch (error) { return next(error); }
}

export async function deleteProjectController(req, res, next) {
  try {
    const project = await projectService.deleteProject(req.params.id);
    if (!project) return res.status(404).json({ success: false, error: { code: "PROJECT_NOT_FOUND", message: "Project not found." } });
    return res.json({ success: true, data: project });
  } catch (error) { return next(error); }
}
