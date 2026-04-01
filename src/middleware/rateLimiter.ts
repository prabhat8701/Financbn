import { Request, Response, NextFunction } from "express";

const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

const WINDOW_SIZE_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 100; // 100 requests per minute

export const rateLimiter = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || req.get("x-forwarded-for") || "unknown";
  const now = Date.now();

  const userLimit = rateLimitMap.get(ip) || { count: 0, lastReset: now };

  if (now - userLimit.lastReset > WINDOW_SIZE_MS) {
    userLimit.count = 0;
    userLimit.lastReset = now;
  }

  userLimit.count++;
  rateLimitMap.set(ip, userLimit);

  if (userLimit.count > MAX_REQUESTS) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  next();
};
