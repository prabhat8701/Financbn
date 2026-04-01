import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../services/db";
import { UserSchema, UserLoginSchema } from "../validators/schema";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-replace-in-production";

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { email, password, name, role, status } = UserSchema.parse(req.body);

      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ error: "User already exists with this email." });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: { email, password: hashedPassword, name, role, status },
      });

      res.status(201).json({
        message: "User registered successfully",
        user: { id: user.id, email: user.email, name: user.name, role: user.role, status: user.status },
      });
    } catch (error: any) {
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
  static async login(req: Request, res: Response) {

    try {
      const { email, password } = UserLoginSchema.parse(req.body);

      const user = await prisma.user.findUnique({ where: { email } });

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: "Invalid email or password." });
      }

      if (user.status === "INACTIVE") {
        return res.status(403).json({ error: "Account is inactive. Please contact admin." });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role, status: user.status },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.status(200).json({
        message: "Login successful",
        token,
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
      });
    } catch (error: any) {
      res.status(400).json({ error: error.errors || error.message });
    }
  }
}
