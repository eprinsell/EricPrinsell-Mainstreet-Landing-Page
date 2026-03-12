import { Router, type IRouter } from "express";
import { db, leadsTable } from "@workspace/db";
import { SubmitLeadBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/leads", async (req, res) => {
  const parsed = SubmitLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request data" });
    return;
  }

  try {
    const [lead] = await db
      .insert(leadsTable)
      .values({
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        email: parsed.data.email,
        company: parsed.data.company,
        jobTitle: parsed.data.jobTitle ?? null,
        phone: parsed.data.phone ?? null,
        employeeCount: parsed.data.employeeCount ?? null,
        annualRevenue: parsed.data.annualRevenue ?? null,
        biggestChallenge: parsed.data.biggestChallenge ?? null,
        howDidYouHear: parsed.data.howDidYouHear ?? null,
      })
      .returning({ id: leadsTable.id });

    res.status(201).json({ id: lead.id, message: "Thank you! We'll be in touch within 24 hours." });
  } catch (err) {
    console.error("Failed to insert lead:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
