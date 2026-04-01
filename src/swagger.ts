import swaggerJSDoc from "swagger-jsdoc";

const options: swaggerJSDoc.Options = {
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


export const swaggerSpec = swaggerJSDoc(options);
