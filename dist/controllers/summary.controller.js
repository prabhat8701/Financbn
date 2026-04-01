"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SummaryController = void 0;
const db_1 = __importDefault(require("../services/db"));
class SummaryController {
    /**
     * @swagger
     * /api/summary:
     *   get:
     *     tags: [Dashboard]
     *     summary: Get dashboard summary totals (Analyst/Admin only)
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Summary stats
     */
    static async getSummary(req, res) {
        try {
            const records = await db_1.default.financialRecord.findMany({
                where: { deletedAt: null },
            });
            const totalIncome = records
                .filter((r) => r.type === "INCOME")
                .reduce((sum, r) => sum + r.amount, 0);
            const totalExpenses = records
                .filter((r) => r.type === "EXPENSE")
                .reduce((sum, r) => sum + r.amount, 0);
            const netBalance = totalIncome - totalExpenses;
            const categoryTotals = records.reduce((acc, r) => {
                if (!acc[r.category])
                    acc[r.category] = 0;
                acc[r.category] += r.amount;
                return acc;
            }, {});
            const recentActivity = await db_1.default.financialRecord.findMany({
                orderBy: { date: "desc" },
                take: 5,
                include: { user: { select: { name: true } } },
            });
            res.status(200).json({
                totalIncome,
                totalExpenses,
                netBalance,
                categoryTotals,
                recentActivity,
            });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    /**
     * @swagger
     * /api/trends:
     *   get:
     *     tags: [Dashboard]
     *     summary: Get monthly income vs expense trends (Analyst/Admin only)
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Monthly trends data
     */
    static async getTrends(req, res) {
        try {
            // Basic monthly trends implementation
            const records = await db_1.default.financialRecord.findMany({
                where: { deletedAt: null },
                orderBy: { date: "asc" },
            });
            const trends = records.reduce((acc, record) => {
                const month = new Date(record.date).toLocaleString("default", { month: "short", year: "numeric" });
                if (!acc[month])
                    acc[month] = { income: 0, expenses: 0 };
                if (record.type === "INCOME")
                    acc[month].income += record.amount;
                else
                    acc[month].expenses += record.amount;
                return acc;
            }, {});
            res.status(200).json(trends);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.SummaryController = SummaryController;
