import { z } from "zod";
export declare const UserSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    name: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<{
        readonly VIEWER: "VIEWER";
        readonly ANALYST: "ANALYST";
        readonly ADMIN: "ADMIN";
    }>>;
    status: z.ZodDefault<z.ZodEnum<{
        readonly ACTIVE: "ACTIVE";
        readonly INACTIVE: "INACTIVE";
    }>>;
}, z.core.$strip>;
export declare const UserLoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
export declare const FinancialRecordSchema: z.ZodObject<{
    amount: z.ZodNumber;
    type: z.ZodEnum<{
        INCOME: "INCOME";
        EXPENSE: "EXPENSE";
    }>;
    category: z.ZodString;
    date: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodDate]>>;
    notes: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const RecordFilterSchema: z.ZodObject<{
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodEnum<{
        INCOME: "INCOME";
        EXPENSE: "EXPENSE";
    }>>;
    category: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
