import { z } from "zod";
import { ROLES, STATUS } from "../utils/constants";

export const UserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  role: z.nativeEnum(ROLES).default(ROLES.VIEWER),
  status: z.nativeEnum(STATUS).default(STATUS.ACTIVE),
});

export const UserLoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const FinancialRecordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(["INCOME", "EXPENSE"]),
  category: z.string().min(2),
  date: z.string().datetime().or(z.date()).optional(),
  notes: z.string().optional(),
});

export const RecordFilterSchema = z.object({
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  type: z.enum(["INCOME", "EXPENSE"]).optional(),
  category: z.string().optional(),
});
