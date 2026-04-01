import { Request, Response, NextFunction } from "express";
import { Role } from "../utils/constants";
export interface AuthRequest extends Request {
    user?: {
        id: string;
        email: string;
        role: Role;
        status: string;
    };
}
export declare const authenticate: (req: AuthRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const authorize: (roles: Role[]) => (req: AuthRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
