import { google } from "googleapis";

let connectionSettings: any;

async function getAccessToken() {
  if (
    connectionSettings &&
    connectionSettings.settings.expires_at &&
    new Date(connectionSettings.settings.expires_at).getTime() > Date.now()
  ) {
    return connectionSettings.settings.access_token;
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? "repl " + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? "depl " + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error("X-Replit-Token not found for repl/depl");
  }

  connectionSettings = await fetch(
    "https://" +
      hostname +
      "/api/v2/connection?include_secrets=true&connector_names=google-mail",
    {
      headers: {
        Accept: "application/json",
        "X-Replit-Token": xReplitToken,
      },
    }
  )
    .then((res) => res.json())
    .then((data) => data.items?.[0]);

  const accessToken =
    connectionSettings?.settings?.access_token ||
    connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error("Gmail not connected");
  }
  return accessToken;
}

export async function getUncachableGmailClient() {
  const accessToken = await getAccessToken();
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });
  return google.gmail({ version: "v1", auth: oauth2Client });
}

function buildEmailRaw(to: string, subject: string, body: string) {
  const message = [
    `To: ${to}`,
    `Subject: ${subject}`,
    `MIME-Version: 1.0`,
    `Content-Type: text/plain; charset=utf-8`,
    ``,
    body,
  ].join("\n");

  return Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

interface LeadData {
  companyName: string;
  email: string;
  phone?: string | null;
  industry?: string | null;
  industryOther?: string | null;
  developingNewProduct?: string | null;
  hasUsTechnicalWorkers?: string | null;
  technicalUncertainty?: string | null;
  isProfitableOrEarlyStage?: string | null;
}

const CALENDAR_LINK = "https://calendar.app.google/Xa6UQKg7G6wQR2Wr9";
const CONTACT_EMAIL = "eric.prinsell@bench.co";

export async function sendLeadNotificationEmail(lead: LeadData) {
  const answerSummary = `
Company Name: ${lead.companyName}
Email: ${lead.email}
Phone: ${lead.phone || "Not provided"}
Industry: ${lead.industry || "Not provided"}${lead.industryOther ? ` — ${lead.industryOther}` : ""}

R&D Eligibility Answers
------------------------
Developing new/improved product or process?  →  ${lead.developingNewProduct || "Not answered"}
U.S.-based employees/contractors doing technical work?  →  ${lead.hasUsTechnicalWorkers || "Not answered"}
Technical uncertainty encountered?  →  ${lead.technicalUncertainty || "Not answered"}
Profitable or within first 5 years / under $5M revenue?  →  ${lead.isProfitableOrEarlyStage || "Not answered"}
  `.trim();

  const body = `
New R&D Tax Credit Lead Submission
====================================

${answerSummary}

====================================
Submitted via MainStreet Landing Page
  `.trim();

  const gmail = await getUncachableGmailClient();

  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: buildEmailRaw(
        CONTACT_EMAIL,
        `New R&D Lead: ${lead.companyName} <${lead.email}>`,
        body
      ),
    },
  });
}

export async function sendProspectConfirmationEmail(lead: LeadData) {
  const answerSummary = `
YOUR ELIGIBILITY SURVEY RESPONSES
====================================

Company:   ${lead.companyName}
Industry:  ${lead.industry || "Not provided"}${lead.industryOther ? ` — ${lead.industryOther}` : ""}

1. Developing a new or improved product/process?
   → ${lead.developingNewProduct || "Not answered"}

2. U.S.-based employees or contractors doing technical work?
   → ${lead.hasUsTechnicalWorkers || "Not answered"}

3. Encountered technical uncertainty during development?
   → ${lead.technicalUncertainty || "Not answered"}

4. Business profitable, or in first 5 years with under $5M revenue?
   → ${lead.isProfitableOrEarlyStage || "Not answered"}
  `.trim();

  const body = `
Hi ${lead.companyName} team,

Thank you for completing your R&D Tax Credit Eligibility Survey with MainStreet!

Based on your responses, you may qualify for significant R&D tax credits. Here's a copy of what you submitted:

${answerSummary}

WHAT HAPPENS NEXT?
====================================
Schedule a free 15-20 minute Discovery Call with our R&D tax credit specialist to:
  • Finalize your eligible Qualified R&D Expenditures
  • Review a few key supporting documents
  • Receive your final Tax Credits Estimate

Book your Discovery Call here:
${CALENDAR_LINK}

You can also upload supporting documents (tax returns, payroll reports, employee roster) at the link provided after booking.

Questions? Reach me directly:
Eric Prinsell
${CONTACT_EMAIL}

Looking forward to helping you claim every dollar you deserve.

Best,
Eric Prinsell
MainStreet R&D Tax Credit Specialist
${CONTACT_EMAIL}
  `.trim();

  const gmail = await getUncachableGmailClient();

  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw: buildEmailRaw(
        lead.email,
        `Your R&D Tax Credit Eligibility Summary — MainStreet`,
        body
      ),
    },
  });
}
