"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecordFilterSchema = exports.FinancialRecordSchema = exports.UserLoginSchema = exports.UserSchema = void 0;
const zod_1 = require("zod");
const constants_1 = require("../utils/constants");
exports.UserSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(6),
    name: zod_1.z.string().min(2),
    role: zod_1.z.nativeEnum(constants_1.ROLES).default(constants_1.ROLES.VIEWER),
    status: zod_1.z.nativeEnum(constants_1.STATUS).default(constants_1.STATUS.ACTIVE),
});
exports.UserLoginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string(),
});
exports.FinancialRecordSchema = zod_1.z.object({
    amount: zod_1.z.number().positive(),
    type: zod_1.z.enum(["INCOME", "EXPENSE"]),
    category: zod_1.z.string().min(2),
    date: zod_1.z.string().datetime().or(zod_1.z.date()).optional(),
    notes: zod_1.z.string().optional(),
});
exports.RecordFilterSchema = zod_1.z.object({
    startDate: zod_1.z.string().datetime().optional(),
    endDate: zod_1.z.string().datetime().optional(),
    type: zod_1.z.enum(["INCOME", "EXPENSE"]).optional(),
    category: zod_1.z.string().optional(),
});
