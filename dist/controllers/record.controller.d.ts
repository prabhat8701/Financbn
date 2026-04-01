import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
export declare class RecordController {
    static create(req: AuthRequest, res: Response): Promise<void>;
    static getAll(req: AuthRequest, res: Response): Promise<void>;
    static getById(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    static update(req: AuthRequest, res: Response): Promise<void>;
    static delete(req: AuthRequest, res: Response): Promise<void>;
}
