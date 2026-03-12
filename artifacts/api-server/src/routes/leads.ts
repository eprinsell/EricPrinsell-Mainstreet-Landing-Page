import { Router, type IRouter } from "express";
import { db, leadsTable } from "@workspace/db";
import { SubmitLeadBody } from "@workspace/api-zod";
import { sendLeadNotificationEmail } from "../lib/gmail.js";

const router: IRouter = Router();

router.post("/leads", async (req, res) => {
  const parsed = SubmitLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request data" });
    return;
  }

  const data = parsed.data;

  try {
    const [lead] = await db
      .insert(leadsTable)
      .values({
        companyName: data.companyName,
        email: data.email,
        phone: data.phone ?? null,
        industry: data.industry ?? null,
        industryOther: data.industryOther ?? null,
        developingNewProduct: data.developingNewProduct ?? null,
        hasUsTechnicalWorkers: data.hasUsTechnicalWorkers ?? null,
        technicalUncertainty: data.technicalUncertainty ?? null,
        isProfitableOrEarlyStage: data.isProfitableOrEarlyStage ?? null,
      })
      .returning({ id: leadsTable.id });

    // Send notification email — non-blocking, don't fail the request if email fails
    sendLeadNotificationEmail({
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      industry: data.industry,
      industryOther: data.industryOther,
      developingNewProduct: data.developingNewProduct,
      hasUsTechnicalWorkers: data.hasUsTechnicalWorkers,
      technicalUncertainty: data.technicalUncertainty,
      isProfitableOrEarlyStage: data.isProfitableOrEarlyStage,
    }).catch((err) => {
      console.error("Failed to send lead notification email:", err);
    });

    res.status(201).json({
      id: lead.id,
      message: "Thank you! We'll be in touch within 24 hours.",
    });
  } catch (err) {
    console.error("Failed to insert lead:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
