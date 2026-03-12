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

export async function sendLeadNotificationEmail(lead: {
  companyName: string;
  email: string;
  phone?: string | null;
  industry?: string | null;
  industryOther?: string | null;
  developingNewProduct?: string | null;
  hasUsTechnicalWorkers?: string | null;
  technicalUncertainty?: string | null;
  isProfitableOrEarlyStage?: string | null;
}) {
  const NOTIFY_EMAIL = "eric.prinsell@bench.co";

  const body = `
New R&D Tax Credit Lead Submission
====================================

Company Name: ${lead.companyName}
Email: ${lead.email}
Phone: ${lead.phone || "Not provided"}
Industry: ${lead.industry || "Not provided"}${lead.industryOther ? ` (${lead.industryOther})` : ""}

R&D Eligibility Answers
------------------------
Developing new/improved product or process?
  → ${lead.developingNewProduct || "Not answered"}

U.S.-based employees/contractors doing technical work?
  → ${lead.hasUsTechnicalWorkers || "Not answered"}

Technical uncertainty encountered during development?
  → ${lead.technicalUncertainty || "Not answered"}

Business profitable, or within first 5 years / under $5M revenue?
  → ${lead.isProfitableOrEarlyStage || "Not answered"}

====================================
Submitted via MainStreet Landing Page
  `.trim();

  const subject = `New R&D Lead: ${lead.companyName} <${lead.email}>`;

  const message = [
    `To: ${NOTIFY_EMAIL}`,
    `Subject: ${subject}`,
    `Content-Type: text/plain; charset=utf-8`,
    ``,
    body,
  ].join("\n");

  const encoded = Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  const gmail = await getUncachableGmailClient();
  await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw: encoded },
  });
}
