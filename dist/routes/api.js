"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const record_controller_1 = require("../controllers/record.controller");
const summary_controller_1 = require("../controllers/summary.controller");
const user_controller_1 = require("../controllers/user.controller");
const auth_1 = require("../middleware/auth");
const constants_1 = require("../utils/constants");
const router = (0, express_1.Router)();
// Public routes
router.post("/auth/register", auth_controller_1.AuthController.register);
router.post("/auth/login", auth_controller_1.AuthController.login);
// Protected routes (Viewer, Analyst, Admin)
router.use(auth_1.authenticate);
// Financial records
router.get("/records", record_controller_1.RecordController.getAll); // All can view
router.get("/records/:id", record_controller_1.RecordController.getById); // All can view
router.post("/records", (0, auth_1.authorize)([constants_1.ROLES.ADMIN]), record_controller_1.RecordController.create); // Only Admin can create
router.put("/records/:id", (0, auth_1.authorize)([constants_1.ROLES.ADMIN]), record_controller_1.RecordController.update); // Only Admin can update
router.delete("/records/:id", (0, auth_1.authorize)([constants_1.ROLES.ADMIN]), record_controller_1.RecordController.delete); // Only Admin can delete
// Dashboard and Summaries
router.get("/summary", (0, auth_1.authorize)([constants_1.ROLES.ANALYST, constants_1.ROLES.ADMIN]), summary_controller_1.SummaryController.getSummary); // Analyst or Admin
router.get("/trends", (0, auth_1.authorize)([constants_1.ROLES.ANALYST, constants_1.ROLES.ADMIN]), summary_controller_1.SummaryController.getTrends); // Analyst or Admin
// User Management (Admin only)
router.get("/users", (0, auth_1.authorize)([constants_1.ROLES.ADMIN]), user_controller_1.UserController.getAll);
router.patch("/users/:id/status", (0, auth_1.authorize)([constants_1.ROLES.ADMIN]), user_controller_1.UserController.updateStatus);
router.patch("/users/:id/role", (0, auth_1.authorize)([constants_1.ROLES.ADMIN]), user_controller_1.UserController.updateRole);
exports.default = router;
