import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Role } from "../utils/constants";

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key-replace-in-production";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: Role;
    status: string;
  };
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;

    if (req.user?.status === "INACTIVE") {
      return res.status(403).json({ error: "Account is inactive. Please contact admin." });
    }

    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token." });
  }
};

export const authorize = (roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden: You don't have enough permissions." });
    }

    next();
  };
};
