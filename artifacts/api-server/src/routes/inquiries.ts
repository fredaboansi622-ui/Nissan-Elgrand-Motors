import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, inquiriesTable } from "@workspace/db";
import {
  ListInquiriesResponse,
  CreateInquiryBody,
  UpdateInquiryParams,
  UpdateInquiryBody,
  UpdateInquiryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/inquiries", async (_req, res): Promise<void> => {
  const inquiries = await db
    .select()
    .from(inquiriesTable)
    .orderBy(inquiriesTable.createdAt);

  const mapped = inquiries.map((i) => ({
    ...i,
    createdAt: i.createdAt.toISOString(),
  }));

  res.json(ListInquiriesResponse.parse(mapped));
});

router.post("/inquiries", async (req, res): Promise<void> => {
  const parsed = CreateInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [inquiry] = await db
    .insert(inquiriesTable)
    .values(parsed.data)
    .returning();

  res.status(201).json({
    ...inquiry,
    createdAt: inquiry.createdAt.toISOString(),
  });
});

router.patch("/inquiries/:id", async (req, res): Promise<void> => {
  const params = UpdateInquiryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [inquiry] = await db
    .update(inquiriesTable)
    .set(parsed.data)
    .where(eq(inquiriesTable.id, params.data.id))
    .returning();

  if (!inquiry) {
    res.status(404).json({ error: "Inquiry not found" });
    return;
  }

  res.json(UpdateInquiryResponse.parse({
    ...inquiry,
    createdAt: inquiry.createdAt.toISOString(),
  }));
});

export default router;
