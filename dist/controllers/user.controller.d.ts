import { Request, Response } from "express";
export declare class UserController {
    static getAll(req: Request, res: Response): Promise<void>;
    static updateStatus(req: Request, res: Response): Promise<void>;
    static updateRole(req: Request, res: Response): Promise<void>;
}
