import { Router, type IRouter } from "express";
import { eq, count } from "drizzle-orm";
import { db, vehiclesTable, reservationsTable, inquiriesTable, reviewsTable } from "@workspace/db";
import { GetStatsSummaryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/stats/summary", async (_req, res): Promise<void> => {
  const [totalVehiclesResult] = await db.select({ count: count() }).from(vehiclesTable);
  const [availableVehiclesResult] = await db
    .select({ count: count() })
    .from(vehiclesTable)
    .where(eq(vehiclesTable.status, "available"));

  const [totalReservationsResult] = await db.select({ count: count() }).from(reservationsTable);
  const [pendingReservationsResult] = await db
    .select({ count: count() })
    .from(reservationsTable)
    .where(eq(reservationsTable.status, "pending"));

  const [totalInquiriesResult] = await db.select({ count: count() }).from(inquiriesTable);
  const [unreadInquiriesResult] = await db
    .select({ count: count() })
    .from(inquiriesTable)
    .where(eq(inquiriesTable.status, "unread"));

  const [totalReviewsResult] = await db
    .select({ count: count() })
    .from(reviewsTable)
    .where(eq(reviewsTable.approved, true));

  res.json(GetStatsSummaryResponse.parse({
    totalVehicles: totalVehiclesResult?.count ?? 0,
    availableVehicles: availableVehiclesResult?.count ?? 0,
    totalReservations: totalReservationsResult?.count ?? 0,
    pendingReservations: pendingReservationsResult?.count ?? 0,
    totalInquiries: totalInquiriesResult?.count ?? 0,
    unreadInquiries: unreadInquiriesResult?.count ?? 0,
    totalReviews: totalReviewsResult?.count ?? 0,
  }));
});

export default router;
