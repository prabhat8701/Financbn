import { Response } from "express";
import prisma from "../services/db";
import { AuthRequest } from "../middleware/auth";

export class SummaryController {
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
  static async getSummary(req: AuthRequest, res: Response) {
    try {
      const records = await prisma.financialRecord.findMany({
        where: { deletedAt: null },
      });


      const totalIncome = records
        .filter((r: any) => r.type === "INCOME")
        .reduce((sum: number, r: any) => sum + r.amount, 0);

      const totalExpenses = records
        .filter((r: any) => r.type === "EXPENSE")
        .reduce((sum: number, r: any) => sum + r.amount, 0);

      const netBalance = totalIncome - totalExpenses;

      const categoryTotals = records.reduce((acc: any, r: any) => {
        if (!acc[r.category]) acc[r.category] = 0;
        acc[r.category] += r.amount;
        return acc;
      }, {});


      const recentActivity = await prisma.financialRecord.findMany({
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
    } catch (error: any) {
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
  static async getTrends(req: AuthRequest, res: Response) {
    try {
      // Basic monthly trends implementation
      const records = await prisma.financialRecord.findMany({
        where: { deletedAt: null },
        orderBy: { date: "asc" },
      });


      const trends = records.reduce((acc: any, record: any) => {
        const month = new Date(record.date).toLocaleString("default", { month: "short", year: "numeric" });
        if (!acc[month]) acc[month] = { income: 0, expenses: 0 };

        if (record.type === "INCOME") acc[month].income += record.amount;
        else acc[month].expenses += record.amount;

        return acc;
      }, {});

      res.status(200).json(trends);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
