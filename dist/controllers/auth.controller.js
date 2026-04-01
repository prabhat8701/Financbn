"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = __importDefault(require("../services/db"));
const schema_1 = require("../validators/schema");
const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-replace-in-production";
class AuthController {
    static async register(req, res) {
        try {
            const { email, password, name, role, status } = schema_1.UserSchema.parse(req.body);
            const existingUser = await db_1.default.user.findUnique({ where: { email } });
            if (existingUser) {
                return res.status(400).json({ error: "User already exists with this email." });
            }
            const hashedPassword = await bcryptjs_1.default.hash(password, 10);
            const user = await db_1.default.user.create({
                data: { email, password: hashedPassword, name, role, status },
            });
            res.status(201).json({
                message: "User registered successfully",
                user: { id: user.id, email: user.email, name: user.name, role: user.role, status: user.status },
            });
        }
        catch (error) {
            res.status(400).json({ error: error.errors || error.message });
        }
    }
    /**
     * @swagger
     * /api/auth/login:
     *   post:
     *     tags: [Auth]
     *     summary: Login and get a JWT token
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               email:
     *                 type: string
     *               password:
     *                 type: string
     *     responses:
     *       200:
     *         description: Returns token and user data
     *       401:
     *         description: Invalid credentials
     */
    static async login(req, res) {
        try {
            const { email, password } = schema_1.UserLoginSchema.parse(req.body);
            const user = await db_1.default.user.findUnique({ where: { email } });
            if (!user || !(await bcryptjs_1.default.compare(password, user.password))) {
                return res.status(401).json({ error: "Invalid email or password." });
            }
            if (user.status === "INACTIVE") {
                return res.status(403).json({ error: "Account is inactive. Please contact admin." });
            }
            const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role, status: user.status }, JWT_SECRET, { expiresIn: "1d" });
            res.status(200).json({
                message: "Login successful",
                token,
                user: { id: user.id, email: user.email, name: user.name, role: user.role },
            });
        }
        catch (error) {
            res.status(400).json({ error: error.errors || error.message });
        }
    }
}
exports.AuthController = AuthController;
