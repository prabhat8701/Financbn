"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rateLimiter = void 0;
const rateLimitMap = new Map();
const WINDOW_SIZE_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 100; // 100 requests per minute
const rateLimiter = (req, res, next) => {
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
exports.rateLimiter = rateLimiter;
