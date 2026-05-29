import { pgTable, text, serial, timestamp, integer, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const vehiclesTable = pgTable("vehicles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  trim: text("trim").notNull(),
  price: numeric("price", { precision: 12, scale: 2 }).notNull(),
  mileage: integer("mileage").notNull(),
  fuelType: text("fuel_type").notNull(),
  engineSize: text("engine_size").notNull(),
  transmission: text("transmission").notNull(),
  seating: integer("seating").notNull(),
  condition: text("condition").notNull(),
  importStatus: text("import_status").notNull(),
  deliveryTimeline: text("delivery_timeline").notNull(),
  status: text("status").notNull().default("available"),
  images: text("images").array().notNull().default([]),
  safetyFeatures: text("safety_features"),
  description: text("description"),
  year: integer("year").default(2014),
  color: text("color"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertVehicleSchema = createInsertSchema(vehiclesTable).omit({ id: true, createdAt: true });
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehiclesTable.$inferSelect;
