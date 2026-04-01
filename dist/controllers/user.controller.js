"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const db_1 = __importDefault(require("../services/db"));
class UserController {
    /**
     * @swagger
     * /api/users:
     *   get:
     *     tags: [Users]
     *     summary: List all users (Admin only)
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: List of users
     */
    static async getAll(req, res) {
        try {
            const users = await db_1.default.user.findMany({
                select: { id: true, email: true, name: true, role: true, status: true, createdAt: true },
            });
            res.status(200).json(users);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    /**
     * @swagger
     * /api/users/{id}/status:
     *   patch:
     *     tags: [Users]
     *     summary: Update user status (Admin only)
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema: { type: string }
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema: { type: object, properties: { status: { type: string, enum: [ACTIVE, INACTIVE] } } }
     *     responses:
     *       200:
     *         description: Status updated
     */
    static async updateStatus(req, res) {
        try {
            const { status } = req.body;
            const user = await db_1.default.user.update({
                where: { id: req.params.id },
                data: { status },
            });
            res.status(200).json({ message: "User status updated", user });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    /**
     * @swagger
     * /api/users/{id}/role:
     *   patch:
     *     tags: [Users]
     *     summary: Update user role (Admin only)
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema: { type: string }
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema: { type: object, properties: { role: { type: string, enum: [VIEWER, ANALYST, ADMIN] } } }
     *     responses:
     *       200:
     *         description: Role updated
     */
    static async updateRole(req, res) {
        try {
            const { role } = req.body;
            const user = await db_1.default.user.update({
                where: { id: req.params.id },
                data: { role },
            });
            res.status(200).json({ message: "User role updated", user });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.UserController = UserController;
