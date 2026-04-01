"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecordController = void 0;
const db_1 = __importDefault(require("../services/db"));
const schema_1 = require("../validators/schema");
class RecordController {
    /**
     * @swagger
     * /api/records:
     *   post:
     *     tags: [Records]
     *     summary: Create a new financial record (Admin only)
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/FinancialRecord'
     *     responses:
     *       201:
     *         description: Record created
     */
    static async create(req, res) {
        try {
            const { amount, type, category, date, notes } = schema_1.FinancialRecordSchema.parse(req.body);
            const userId = req.user.id;
            const record = await db_1.default.financialRecord.create({
                data: { amount, type, category, date: date ? new Date(date) : undefined, notes, userId },
            });
            res.status(201).json(record);
        }
        catch (error) {
            res.status(400).json({ error: error.errors || error.message });
        }
    }
    /**
     * @swagger
     * /api/records:
     *   get:
     *     tags: [Records]
     *     summary: Get all records with filtering and pagination
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: query
     *         name: type
     *         schema: { type: string, enum: [INCOME, EXPENSE] }
     *       - in: query
     *         name: category
     *         schema: { type: string }
     *       - in: query
     *         name: search
     *         schema: { type: string }
     *       - in: query
     *         name: page
     *         schema: { type: integer, default: 1 }
     *       - in: query
     *         name: limit
     *         schema: { type: integer, default: 10 }
     *     responses:
     *       200:
     *         description: List of records
     */
    static async getAll(req, res) {
        try {
            const { startDate, endDate, type, category, search, page = 1, limit = 10 } = req.query;
            const skip = (Number(page) - 1) * Number(limit);
            const take = Number(limit);
            const filters = {
                deletedAt: null, // Skip soft deleted records
            };
            if (startDate || endDate) {
                filters.date = {};
                if (startDate)
                    filters.date.gte = new Date(startDate);
                if (endDate)
                    filters.date.lte = new Date(endDate);
            }
            if (type)
                filters.type = type;
            if (category)
                filters.category = category;
            if (search) {
                filters.OR = [
                    { notes: { contains: search } },
                    { category: { contains: search } },
                ];
            }
            const [records, total] = await Promise.all([
                db_1.default.financialRecord.findMany({
                    where: filters,
                    orderBy: { date: "desc" },
                    skip,
                    take,
                }),
                db_1.default.financialRecord.count({ where: filters }),
            ]);
            res.status(200).json({
                data: records,
                pagination: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit)),
                },
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    /**
     * @swagger
     * /api/records/{id}:
     *   get:
     *     tags: [Records]
     *     summary: Get a specific record by ID
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema: { type: string }
     *     responses:
     *       200:
     *         description: Record found
     *       404:
     *         description: Not found
     */
    static async getById(req, res) {
        try {
            const record = await db_1.default.financialRecord.findFirst({
                where: { id: req.params.id, deletedAt: null },
            });
            if (!record)
                return res.status(404).json({ error: "Record not found" });
            res.status(200).json(record);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    /**
     * @swagger
     * /api/records/{id}:
     *   put:
     *     tags: [Records]
     *     summary: Update a record (Admin only)
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema: { type: string }
     *     requestBody:
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/FinancialRecord'
     *     responses:
     *       200:
     *         description: Updated
     */
    static async update(req, res) {
        try {
            const validatedData = schema_1.FinancialRecordSchema.partial().parse(req.body);
            const record = await db_1.default.financialRecord.update({
                where: { id: req.params.id },
                data: {
                    ...validatedData,
                    date: validatedData.date ? new Date(validatedData.date) : undefined,
                },
            });
            res.status(200).json(record);
        }
        catch (error) {
            res.status(400).json({ error: error.errors || error.message });
        }
    }
    /**
     * @swagger
     * /api/records/{id}:
     *   delete:
     *     tags: [Records]
     *     summary: Soft-delete a record (Admin only)
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema: { type: string }
     *     responses:
     *       200:
     *         description: Deleted
     */
    static async delete(req, res) {
        try {
            await db_1.default.financialRecord.update({
                where: { id: req.params.id },
                data: { deletedAt: new Date() },
            });
            res.status(200).json({ message: "Record soft-deleted successfully" });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.RecordController = RecordController;
