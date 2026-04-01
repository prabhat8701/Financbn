"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Finance Dashboard API",
            version: "1.0.0",
            description: "Backend API for managing financial records and user roles.",
        },
        servers: [
            {
                url: "http://localhost:3001",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
            schemas: {
                FinancialRecord: {
                    type: "object",
                    required: ["amount", "type", "category"],
                    properties: {
                        amount: { type: "number", example: 100 },
                        type: { type: "string", enum: ["INCOME", "EXPENSE"], example: "INCOME" },
                        category: { type: "string", example: "Salary" },
                        date: { type: "string", format: "date-time", example: "2024-03-01T00:00:00Z" },
                        notes: { type: "string", example: "Monthly paycheck" },
                    },
                },
            },
        },
    },
    apis: ["./src/routes/*.ts", "./src/controllers/*.ts"],
};
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
