import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, reservationsTable, vehiclesTable } from "@workspace/db";
import {
  ListReservationsResponse,
  CreateReservationBody,
  UpdateReservationParams,
  UpdateReservationBody,
  UpdateReservationResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/reservations", async (_req, res): Promise<void> => {
  const reservations = await db
    .select({
      id: reservationsTable.id,
      vehicleId: reservationsTable.vehicleId,
      vehicleName: vehiclesTable.name,
      customerName: reservationsTable.customerName,
      customerPhone: reservationsTable.customerPhone,
      customerEmail: reservationsTable.customerEmail,
      message: reservationsTable.message,
      status: reservationsTable.status,
      createdAt: reservationsTable.createdAt,
    })
    .from(reservationsTable)
    .leftJoin(vehiclesTable, eq(reservationsTable.vehicleId, vehiclesTable.id))
    .orderBy(reservationsTable.createdAt);

  const mapped = reservations.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));

  res.json(ListReservationsResponse.parse(mapped));
});

router.post("/reservations", async (req, res): Promise<void> => {
  const parsed = CreateReservationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [reservation] = await db
    .insert(reservationsTable)
    .values(parsed.data)
    .returning();

  const [vehicle] = await db
    .select({ name: vehiclesTable.name })
    .from(vehiclesTable)
    .where(eq(vehiclesTable.id, reservation.vehicleId));

  res.status(201).json({
    ...reservation,
    vehicleName: vehicle?.name ?? null,
    createdAt: reservation.createdAt.toISOString(),
  });
});

router.patch("/reservations/:id", async (req, res): Promise<void> => {
  const params = UpdateReservationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateReservationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [reservation] = await db
    .update(reservationsTable)
    .set(parsed.data)
    .where(eq(reservationsTable.id, params.data.id))
    .returning();

  if (!reservation) {
    res.status(404).json({ error: "Reservation not found" });
    return;
  }

  const [vehicle] = await db
    .select({ name: vehiclesTable.name })
    .from(vehiclesTable)
    .where(eq(vehiclesTable.id, reservation.vehicleId));

  res.json(UpdateReservationResponse.parse({
    ...reservation,
    vehicleName: vehicle?.name ?? null,
    createdAt: reservation.createdAt.toISOString(),
  }));
});

export default router;
