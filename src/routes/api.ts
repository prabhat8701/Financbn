import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { RecordController } from "../controllers/record.controller";
import { SummaryController } from "../controllers/summary.controller";
import { UserController } from "../controllers/user.controller";
import { authenticate, authorize } from "../middleware/auth";
import { ROLES } from "../utils/constants";

const router = Router();

// Public routes
router.post("/auth/register", AuthController.register);
router.post("/auth/login", AuthController.login);

// Protected routes (Viewer, Analyst, Admin)
router.use(authenticate);

// Financial records
router.get("/records", RecordController.getAll); // All can view
router.get("/records/:id", RecordController.getById); // All can view
router.post("/records", authorize([ROLES.ADMIN]), RecordController.create); // Only Admin can create
router.put("/records/:id", authorize([ROLES.ADMIN]), RecordController.update); // Only Admin can update
router.delete("/records/:id", authorize([ROLES.ADMIN]), RecordController.delete); // Only Admin can delete

// Dashboard and Summaries
router.get("/summary", authorize([ROLES.ANALYST, ROLES.ADMIN]), SummaryController.getSummary); // Analyst or Admin
router.get("/trends", authorize([ROLES.ANALYST, ROLES.ADMIN]), SummaryController.getTrends); // Analyst or Admin

// User Management (Admin only)
router.get("/users", authorize([ROLES.ADMIN]), UserController.getAll);
router.patch("/users/:id/status", authorize([ROLES.ADMIN]), UserController.updateStatus);
router.patch("/users/:id/role", authorize([ROLES.ADMIN]), UserController.updateRole);

export default router;
