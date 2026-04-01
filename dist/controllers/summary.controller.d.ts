import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
export declare class SummaryController {
    static getSummary(req: AuthRequest, res: Response): Promise<void>;
    static getTrends(req: AuthRequest, res: Response): Promise<void>;
}
