require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

// Hard-coded user id to match single demo user
const DEMO_USER_ID = "hire-me@anshumat.org"; // you can use email as id

app.use(cors());
app.use(express.json());

// POST /budget/sync
app.post("/budget/sync", async (req, res) => {
  try {
    const { budget } = req.body;

    if (!budget || typeof budget !== "object") {
      return res
        .status(400)
        .json({ success: false, error: "Invalid budget payload" });
    }

    const syncedAt = new Date();

    const saved = await prisma.budget.create({
      data: {
        userId: DEMO_USER_ID,
        income: budget.income ?? 0,
        monthlyBills: budget.monthlyBills ?? 0,
        food: budget.food ?? 0,
        transport: budget.transport ?? 0,
        subscriptions: budget.subscriptions ?? 0,
        miscellaneous: budget.miscellaneous ?? 0,
        syncedAt,
      },
    });

    return res.json({
      success: true,
      syncedAt: saved.syncedAt.toISOString(),
    });
  } catch (err) {
    console.error("Error in /budget/sync", err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
});

// GET /budget/latest
app.get("/budget/latest", async (_req, res) => {
  try {
    const latest = await prisma.budget.findFirst({
      where: { userId: DEMO_USER_ID },
      orderBy: { syncedAt: "desc" },
    });

    if (!latest) {
      return res
        .status(404)
        .json({ success: false, error: "No budget found" });
    }

    return res.json({
      success: true,
      budget: {
        income: latest.income,
        monthlyBills: latest.monthlyBills,
        food: latest.food,
        transport: latest.transport,
        subscriptions: latest.subscriptions,
        miscellaneous: latest.miscellaneous,
      },
      syncedAt: latest.syncedAt.toISOString(),
    });
  } catch (err) {
    console.error("Error in /budget/latest", err);
    return res
      .status(500)
      .json({ success: false, error: "Internal server error" });
  }
});

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
