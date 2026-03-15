import PptxGenJS from "pptxgenjs";
import { createRequire } from "module";
import { readFileSync } from "fs";

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.33" x 7.5"
pptx.author = "MainStreet";
pptx.company = "MainStreet";
pptx.title = "R&D Tax Credit — Your Credits. Maximized.";

// Brand palette
const DEEP   = "0D1F17";
const FOREST = "1B4332";
const CREAM  = "F0EAD8";
const LIME   = "3DB87A";
const LIME_L = "7EEAA8";
const GREY   = "6B7280";
const RED    = "FCA5A5";

const W = 13.33; // slide width inches
const H = 7.5;   // slide height inches

function darkSlide(sld) {
  sld.background = { color: DEEP };
}
function lightSlide(sld) {
  sld.background = { color: CREAM };
}
function tag(sld, text, x, y, w, color = LIME) {
  sld.addText(text, { x, y, w, h: 0.35, fontSize: 10, bold: true, color, charSpacing: 3, valign: "top" });
}
function heading(sld, text, x, y, w, color = DEEP, size = 36) {
  sld.addText(text, { x, y, w, h: 1.2, fontSize: size, bold: true, color, fontFace: "Arial Black", valign: "top", breakLine: false });
}
function body(sld, text, x, y, w, h, color, size = 14) {
  sld.addText(text, { x, y, w, h, fontSize: size, color, valign: "top" });
}
function footer(sld, color = "888888") {
  sld.addText("mainstreet.com  •  Confidential", {
    x: 0.5, y: H - 0.38, w: W - 1, h: 0.3, fontSize: 9, color, align: "left", valign: "middle"
  });
}
function card(sld, x, y, w, h, fill = FOREST, line) {
  const opts = { x, y, w, h, fill: { color: fill }, rectRadius: 0.12 };
  if (line) opts.line = line;
  sld.addShape(pptx.ShapeType.roundRect, opts);
}
function bullet(sld, items, x, y, w, h, color = CREAM, size = 12) {
  const rows = items.map(t => ({ text: t, options: { bullet: { type: "bullet", indent: 10 }, paraSpaceAfter: 4 } }));
  sld.addText(rows, { x, y, w, h, fontSize: size, color, valign: "top" });
}

// ─── SLIDE 1 — Title ───────────────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  darkSlide(sld);
  sld.addText("YOUR CREDITS.", { x: 0.6, y: 1.0, w: 9, h: 1.5, fontSize: 72, bold: true, color: CREAM, fontFace: "Arial Black" });
  sld.addText("MAXIMIZED.", { x: 0.6, y: 2.4, w: 9, h: 1.5, fontSize: 72, bold: true, color: LIME, fontFace: "Arial Black" });
  sld.addText("MainStreet helps technology companies and growing businesses identify,\ncalculate, and claim R&D tax credits in partnership with your CPA.", {
    x: 0.6, y: 3.9, w: 7.5, h: 1.0, fontSize: 14, color: "AAAAAA"
  });
  // Value prop cards
  card(sld, 0.6, 5.1, 3.6, 0.9, FOREST, { color: LIME, pt: 1 });
  sld.addText("Cash flow friendly", { x: 0.7, y: 5.15, w: 3.4, h: 0.3, fontSize: 12, bold: true, color: LIME_L });
  sld.addText("Payment option of up to 12 months available.", { x: 0.7, y: 5.48, w: 3.4, h: 0.3, fontSize: 10, color: "AAAAAA" });
  card(sld, 4.4, 5.1, 4.5, 0.9, FOREST, { color: LIME, pt: 1 });
  sld.addText("Fee scales down as you grow", { x: 4.5, y: 5.15, w: 4.3, h: 0.3, fontSize: 12, bold: true, color: LIME_L });
  sld.addText("More MainStreet & Bench services = the less you pay.", { x: 4.5, y: 5.48, w: 4.3, h: 0.3, fontSize: 10, color: "AAAAAA" });
  footer(sld, "555555");
  sld.addText("CONFIDENTIAL", { x: W - 2.2, y: 0.3, w: 2.0, h: 0.3, fontSize: 9, bold: true, color: LIME, charSpacing: 3, align: "right" });
}

// ─── SLIDE 2 — What Is the R&D Tax Credit? ────────────────────────────────
{
  const sld = pptx.addSlide();
  lightSlide(sld);
  tag(sld, "THE FEDERAL R&D TAX CREDIT", 0.6, 0.35, 6);
  heading(sld, "What is the Federal R&D Tax Credit?", 0.6, 0.7, W - 1.2, DEEP, 30);
  sld.addText("The R&D Tax Credit is a $22B government tax incentive program that rewards\nU.S. companies for their investments in innovation and technology development.", {
    x: 0.6, y: 1.7, w: 7.5, h: 0.9, fontSize: 14, color: GREY
  });
  // Left column — roles
  card(sld, 0.5, 2.75, 4.3, 3.5, FOREST);
  sld.addText("HIGHLY QUALIFIED ROLES:", { x: 0.65, y: 2.9, w: 4.0, h: 0.3, fontSize: 11, bold: true, color: LIME_L, charSpacing: 2 });
  const roles = ["C-Suite & Executives", "Project Managers", "Engineers", "Product Development", "Quality Assurance", "Software Developers", "Scientists"];
  bullet(sld, roles, 0.65, 3.25, 4.0, 2.8, CREAM, 12);
  // Right column — benefits
  card(sld, 5.1, 2.75, 7.7, 1.5, FOREST);
  sld.addText("Dollar-for-Dollar", { x: 5.25, y: 2.9, w: 7.3, h: 0.4, fontSize: 22, bold: true, color: LIME, fontFace: "Arial Black" });
  sld.addText("Reduction of Income Tax Liability owed.", { x: 5.25, y: 3.35, w: 7.3, h: 0.3, fontSize: 12, color: "BBBBBB" });
  card(sld, 5.1, 4.45, 7.7, 1.5, FOREST);
  sld.addText("Carryforward Credits", { x: 5.25, y: 4.6, w: 7.3, h: 0.4, fontSize: 22, bold: true, color: LIME, fontFace: "Arial Black" });
  sld.addText("Up to 20 years — bank credits for future tax years.", { x: 5.25, y: 5.05, w: 7.3, h: 0.3, fontSize: 12, color: "BBBBBB" });
  footer(sld);
}

// ─── SLIDE 3 — Qualifying Expenses ────────────────────────────────────────
{
  const sld = pptx.addSlide();
  lightSlide(sld);
  tag(sld, "R&D TAX CREDIT ELIGIBILITY", 0.6, 0.35, 6);
  heading(sld, "Qualifying Expenses", 0.6, 0.7, W - 1.2, DEEP, 34);

  const items = [
    { num: "01", title: "Wages for Qualified Roles", desc: "Salaries for employees directly engaged in R&D activities" },
    { num: "02", title: "Supplies & Materials", desc: "Physical materials consumed or used in the R&D process" },
    { num: "03", title: "Software / Cloud Services", desc: "SaaS tools, platforms, and hosting used to develop or test" },
    { num: "04", title: "Contractors & Consultants (1099)", desc: "65% of payments to third-party R&D contractors" },
  ];
  items.forEach((item, i) => {
    const y = 1.85 + i * 1.25;
    card(sld, 0.5, y, W - 1.0, 1.1, FOREST);
    sld.addText(item.num, { x: 0.7, y: y + 0.1, w: 0.6, h: 0.8, fontSize: 28, bold: true, color: LIME, fontFace: "Arial Black", valign: "middle" });
    sld.addText("✓", { x: W - 1.1, y: y + 0.1, w: 0.5, h: 0.8, fontSize: 24, bold: true, color: LIME, valign: "middle", align: "right" });
    sld.addText(item.title, { x: 1.5, y: y + 0.1, w: 9.5, h: 0.45, fontSize: 16, bold: true, color: CREAM, valign: "top" });
    sld.addText(item.desc, { x: 1.5, y: y + 0.55, w: 9.5, h: 0.4, fontSize: 12, color: "AAAAAA", valign: "top" });
  });
  footer(sld);
}

// ─── SLIDE 4 — Process ────────────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  lightSlide(sld);
  tag(sld, "HOW IT WORKS", 0.6, 0.35, 5);
  heading(sld, "Our R&D Tax Credit Process", 0.6, 0.7, W - 1.2, DEEP, 32);
  sld.addText("From signup to savings — in partnership with your CPA.", { x: 0.6, y: 1.55, w: 8, h: 0.35, fontSize: 13, color: GREY });

  const steps = [
    { n: "1", icon: "📋", title: "Create Account", body: "Free signup + quick survey about your business", sub: "Takes 5 minutes. No credit card required." },
    { n: "2", icon: "🔗", title: "Connect & Upload", body: "Link payroll + upload your tax documents", sub: "Gusto, ADP, JustWorks & more." },
    { n: "3", icon: "🔬", title: "Qualify R&D", body: "We auto-identify your eligible R&D activities", sub: "CPAs & engineers review every activity." },
    { n: "4", icon: "💰", title: "CPA Reviews & You Claim", body: "IRS-ready forms go to your CPA — cash hits your account", sub: "2–6 weeks start to finish" },
  ];
  steps.forEach((s, i) => {
    const x = 0.4 + i * 3.2;
    const fill = i === 3 ? "0A5C38" : FOREST;
    card(sld, x, 2.0, 3.0, 3.8, fill);
    sld.addText(s.n, { x: x + 0.15, y: 2.1, w: 0.6, h: 0.7, fontSize: 32, bold: true, fontFace: "Arial Black", color: i === 3 ? "FFFFFF33" : "3DB87A44" });
    sld.addText(s.icon, { x: x + 0.15, y: 2.85, w: 0.7, h: 0.5, fontSize: 22 });
    sld.addText(s.title, { x: x + 0.15, y: 3.4, w: 2.7, h: 0.7, fontSize: 15, bold: true, color: i === 3 ? "0D1F17" : CREAM, valign: "top" });
    sld.addText(s.body, { x: x + 0.15, y: 4.15, w: 2.7, h: 0.85, fontSize: 11, color: i === 3 ? "0D1F1799" : "FFFFFF99", valign: "top" });
    sld.addText(s.sub, { x: x + 0.15, y: 5.1, w: 2.7, h: 0.5, fontSize: 10, bold: true, color: i === 3 ? "0D1F17" : LIME_L, valign: "top" });
  });
  // Footer bar
  card(sld, 0.4, 6.05, W - 0.8, 0.7, "F5F0E4");
  sld.addText("Success-based fee — we only get paid when you do.  |  Fee spread over 12 months  |  No hidden fees  |  Fee scales down as you grow", {
    x: 0.6, y: 6.15, w: W - 1.2, h: 0.4, fontSize: 10, color: FOREST, align: "center"
  });
}

// ─── SLIDE 5 — Other Credits ──────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  lightSlide(sld);
  tag(sld, "BEYOND THE FEDERAL CREDIT", 0.6, 0.35, 6);
  heading(sld, "Other Ways to Utilize Tax Credits", 0.6, 0.7, W - 1.2, DEEP, 30);

  // Payroll card
  card(sld, 0.5, 1.85, 6.1, 5.1, FOREST);
  sld.addText("Payroll Tax Credit", { x: 0.7, y: 2.0, w: 5.7, h: 0.55, fontSize: 22, bold: true, color: CREAM, fontFace: "Arial Black" });
  sld.addText("Qualified Small Businesses (QSB) can offset their\n\"Employer Portion\" of FICA payroll taxes (SS & Med)", {
    x: 0.7, y: 2.6, w: 5.7, h: 0.85, fontSize: 13, color: "AAAAAA"
  });
  sld.addText("A QSB is any business that has:", { x: 0.7, y: 3.55, w: 5.7, h: 0.35, fontSize: 12, bold: true, color: LIME_L });
  bullet(sld, ["Less than $5 million in annual gross receipts", "Less than 5 years of R&D expenses", "Qualifying research expenses"], 0.7, 3.95, 5.7, 1.5, CREAM, 12);

  // State card
  card(sld, 6.85, 1.85, 6.0, 5.1, FOREST);
  sld.addText("State Tax Credit", { x: 7.05, y: 2.0, w: 5.6, h: 0.55, fontSize: 22, bold: true, color: CREAM, fontFace: "Arial Black" });
  sld.addText("In addition to the federal R&D tax credit,\n36 states currently offer a state-level R&D tax credit.", {
    x: 7.05, y: 2.6, w: 5.6, h: 0.85, fontSize: 13, color: "AAAAAA"
  });
  // Big stat
  card(sld, 7.05, 3.6, 5.4, 1.9, "153B87A22");
  sld.addText("20%+", { x: 7.3, y: 3.75, w: 5.0, h: 1.0, fontSize: 52, bold: true, color: LIME, fontFace: "Arial Black", align: "center" });
  sld.addText("of expenses recovered", { x: 7.3, y: 4.75, w: 5.0, h: 0.4, fontSize: 11, color: "AAAAAA", align: "center" });
  sld.addText("Stack federal + state credits for maximum benefit.", { x: 7.05, y: 5.7, w: 5.6, h: 0.6, fontSize: 11, color: "888888", italic: true });
}

// ─── SLIDE 6 — Dashboard ──────────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  darkSlide(sld);
  tag(sld, "YOUR ACCOUNT", 0.6, 0.35, 5, LIME);
  sld.addText("Your Client Dashboard:", { x: 0.6, y: 0.7, w: W - 1.2, h: 0.65, fontSize: 32, bold: true, color: CREAM, fontFace: "Arial Black" });
  sld.addText("Everything in One Place", { x: 0.6, y: 1.35, w: W - 1.2, h: 0.55, fontSize: 26, bold: true, color: LIME, fontFace: "Arial Black" });

  const features = [
    { icon: "📊", title: "Tax Credits Dashboard", desc: "Track your credit status and history in real time." },
    { icon: "💸", title: "Credits Redemption", desc: "Apply credits against payroll or income taxes." },
    { icon: "📁", title: "Document Center", desc: "All MainStreet-generated forms and uploads in one place." },
    { icon: "🔗", title: "Payroll Connections", desc: "Syncs with Gusto, ADP, Rippling, and more." },
    { icon: "👥", title: "Team Access", desc: "Invite your CPA or team members to collaborate." },
    { icon: "🛡️", title: "$1M IRS Audit Protection", desc: "On timely filed returns." },
  ];
  features.forEach((f, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.4 + col * 4.3;
    const y = 2.1 + row * 2.3;
    card(sld, x, y, 4.1, 2.0, FOREST, { color: LIME, pt: 1 });
    sld.addText(f.icon, { x: x + 0.2, y: y + 0.2, w: 0.6, h: 0.5, fontSize: 22 });
    sld.addText(f.title, { x: x + 0.2, y: y + 0.75, w: 3.7, h: 0.55, fontSize: 13, bold: true, color: CREAM });
    sld.addText(f.desc, { x: x + 0.2, y: y + 1.3, w: 3.7, h: 0.5, fontSize: 11, color: "AAAAAA" });
  });
  footer(sld, "555555");
}

// ─── SLIDE 7 — IRS 4-Part Test ────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  lightSlide(sld);
  tag(sld, "IRS SECTION 41", 0.6, 0.35, 5);
  heading(sld, "The IRS 4-Part Test", 0.6, 0.7, W - 1.2, DEEP, 34);
  sld.addText("Activities must satisfy all four criteria to qualify as Qualified Research Expenses (QREs).", {
    x: 0.6, y: 1.6, w: W - 1.2, h: 0.35, fontSize: 12, color: GREY
  });

  const parts = [
    { num: "01", title: "Permitted Purpose", sub: "New or Improved Business Component", examples: ["New software features & capabilities", "Improved manufacturing processes", "Novel product design & prototyping", "Enhanced algorithms or formulas"] },
    { num: "02", title: "Technological in Nature", sub: "Hard Science Foundation", examples: ["Computer & software engineering", "Mechanical & electrical engineering", "Physics & material sciences"] },
    { num: "03", title: "Elimination of Uncertainty", sub: "Technical Uncertainty Must Exist", examples: ['"Can we build this?"', '"Will it perform at scale?"', '"What approach works?"', '"Is it technically sound?"'] },
    { num: "04", title: "Process of Experimentation", sub: "Systematic Trial & Evaluation", examples: ["Prototype & A/B testing", "Simulation & modeling", "Iterative sprint development", "Trial-and-error evaluation"] },
  ];
  parts.forEach((p, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.4 + col * 6.45;
    const y = 2.1 + row * 2.45;
    card(sld, x, y, 6.2, 2.25, FOREST);
    // Number badge
    sld.addShape(pptx.ShapeType.ellipse, { x: x + 0.2, y: y + 0.15, w: 0.55, h: 0.55, fill: { color: LIME } });
    sld.addText(p.num, { x: x + 0.2, y: y + 0.15, w: 0.55, h: 0.55, fontSize: 11, bold: true, color: DEEP, align: "center", valign: "middle" });
    sld.addText(p.title, { x: x + 0.9, y: y + 0.15, w: 5.1, h: 0.4, fontSize: 15, bold: true, color: CREAM });
    sld.addText(p.sub, { x: x + 0.9, y: y + 0.55, w: 5.1, h: 0.3, fontSize: 11, color: LIME_L });
    bullet(sld, p.examples, x + 0.2, y + 0.95, 5.8, 1.2, CREAM, 11);
  });
}

// ─── SLIDE 8 — Three Immediate Benefits ───────────────────────────────────
{
  const sld = pptx.addSlide();
  darkSlide(sld);
  tag(sld, "ACT NOW", 0.6, 0.35, 5, LIME);
  heading(sld, "Three Immediate Benefits", 0.6, 0.7, W - 1.2, CREAM, 34);

  const benefits = [
    { n: "1", title: "Restate Year-End Financials", desc: "Show better P&L and balance sheet data — more attractive for outside investors or your next capital raise." },
    { n: "2", title: "Increase Creditworthiness", desc: "Stronger financials improve your position with banks and lenders for future investment opportunities." },
    { n: "3", title: "Direct IRS Refund Check", desc: "Cash in hand today — immediate liquidity to reinvest in your business." },
  ];
  benefits.forEach((b, i) => {
    const y = 1.85 + i * 1.65;
    card(sld, 0.5, y, W - 1.0, 1.45, FOREST);
    sld.addText(b.n, { x: 0.7, y: y + 0.05, w: 0.7, h: 1.2, fontSize: 42, bold: true, color: LIME, fontFace: "Arial Black", valign: "middle" });
    sld.addText(b.title, { x: 1.6, y: y + 0.1, w: 9.5, h: 0.5, fontSize: 17, bold: true, color: CREAM });
    sld.addText(b.desc, { x: 1.6, y: y + 0.6, w: 10.5, h: 0.6, fontSize: 13, color: "AAAAAA" });
  });
  sld.addText("Why wait? Amend your returns and unlock these benefits now.", {
    x: 0.5, y: 6.7, w: W - 1.0, h: 0.35, fontSize: 12, color: LIME_L, italic: true, align: "center"
  });
}

// ─── SLIDE 9 — Critical Deadlines ─────────────────────────────────────────
{
  const sld = pptx.addSlide();
  lightSlide(sld);
  tag(sld, "TIME-SENSITIVE OPPORTUNITY", 0.6, 0.35, 7);
  heading(sld, "Critical Deadlines & Opportunities", 0.6, 0.7, W - 1.2, DEEP, 30);

  // 3-Year Lookback
  card(sld, 0.5, 1.85, 6.1, 4.9, FOREST);
  sld.addText("⏰  3-Year Lookback", { x: 0.7, y: 2.0, w: 5.7, h: 0.55, fontSize: 20, bold: true, color: CREAM });
  sld.addText("Federal R&D Tax Credit 'lookback' aligns with open tax years. Direct IRS refunds available for:", {
    x: 0.7, y: 2.65, w: 5.7, h: 0.7, fontSize: 12, color: "AAAAAA"
  });
  ["✓  2022 tax year", "✓  2023 tax year", "✓  2024 tax year"].forEach((yr, i) => {
    sld.addText(yr, { x: 0.7, y: 3.45 + i * 0.55, w: 5.7, h: 0.45, fontSize: 16, bold: true, color: LIME });
  });
  sld.addText("Use this cash injection to fund future innovation or hire your next rockstar employee.", {
    x: 0.7, y: 5.25, w: 5.7, h: 0.8, fontSize: 11, color: "888888", italic: true
  });

  // OBBBA card
  card(sld, 6.85, 1.85, 6.0, 4.9, "4A0000");
  sld.addText("🚨 URGENT", { x: 7.05, y: 2.0, w: 5.6, h: 0.4, fontSize: 13, bold: true, color: "FF6B6B", charSpacing: 2 });
  sld.addText("July 4, 2026", { x: 7.05, y: 2.45, w: 5.6, h: 0.75, fontSize: 30, bold: true, color: CREAM, fontFace: "Arial Black" });
  sld.addText("OBBBA Section 174 Amendment", { x: 7.05, y: 3.25, w: 5.6, h: 0.4, fontSize: 14, bold: true, color: "FF9999" });
  sld.addText("Who Qualifies", { x: 7.05, y: 3.85, w: 5.6, h: 0.3, fontSize: 11, bold: true, color: "CCAAAA" });
  sld.addText("Small businesses with average gross receipts under $31M (prior three years)", {
    x: 7.05, y: 4.2, w: 5.6, h: 0.6, fontSize: 11, color: "AAAAAA"
  });
  sld.addText("What You Gain", { x: 7.05, y: 4.9, w: 5.6, h: 0.3, fontSize: 11, bold: true, color: "CCAAAA" });
  sld.addText("Immediate deduction + direct IRS refunds for overpaid taxes from forced amortization", {
    x: 7.05, y: 5.25, w: 5.6, h: 0.65, fontSize: 11, color: "AAAAAA"
  });
  sld.addText("Once the window closes, these refunds cannot be claimed.", {
    x: 7.05, y: 6.1, w: 5.6, h: 0.35, fontSize: 10, color: "FF6B6B", italic: true
  });
}

// ─── SLIDE 10 — M&A Readiness ─────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  darkSlide(sld);
  tag(sld, "M&A READINESS", 0.6, 0.35, 5, LIME);
  heading(sld, "M&A Readiness + Credit Utilization Details", 0.6, 0.7, W - 1.2, CREAM, 26);

  card(sld, 0.5, 1.75, 7.8, 5.2, FOREST);
  sld.addText("📊", { x: 0.7, y: 1.9, w: 0.7, h: 0.6, fontSize: 28 });
  sld.addText("$1M+", { x: 1.5, y: 1.85, w: 3.0, h: 0.75, fontSize: 36, bold: true, color: LIME, fontFace: "Arial Black" });
  sld.addText("Average financial impact at exit", { x: 1.5, y: 2.6, w: 6.5, h: 0.35, fontSize: 11, color: "888888" });
  sld.addText("M&A Ready? Restate Your Financials Fast.", { x: 0.7, y: 3.1, w: 7.2, h: 0.5, fontSize: 17, bold: true, color: CREAM });
  sld.addText("R&D tax credits directly improve EBITDA and valuation. MainStreet helps you restate prior year-end financials and P&L statements — presenting the strongest possible financial picture to acquirers, investors, and lenders.", {
    x: 0.7, y: 3.65, w: 7.2, h: 0.85, fontSize: 11, color: "AAAAAA"
  });
  const maBullets = ["Meaningfully increases your EBITDA multiple and exit valuation", "Fast financial restatement — days, not months", "CPA-ready documentation for due diligence"];
  bullet(sld, maBullets, 0.7, 4.6, 7.2, 1.2, CREAM, 11);
  sld.addText("↑ EBITDA — Higher valuation multiple at exit", { x: 0.7, y: 6.05, w: 7.2, h: 0.35, fontSize: 11, bold: true, color: LIME_L, italic: true });

  // Right column
  card(sld, 8.55, 1.75, 4.3, 2.3, "1A3525");
  sld.addText("How (C) Corp's Use the R&D Tax Credit", { x: 8.75, y: 1.9, w: 3.9, h: 0.5, fontSize: 12, bold: true, color: LIME_L });
  sld.addText("The R&D tax credit offsets Line 13 - Total Tax on Form 1120", { x: 8.75, y: 2.45, w: 3.9, h: 0.85, fontSize: 11, color: "AAAAAA" });
  card(sld, 8.55, 4.25, 4.3, 2.3, "1A3525");
  sld.addText("How (S) Corp Owners Use the R&D Tax Credit", { x: 8.75, y: 4.4, w: 3.9, h: 0.5, fontSize: 12, bold: true, color: LIME_L });
  sld.addText("Offsets your personal federal income tax liability on Form 1040, Line 18", { x: 8.75, y: 4.95, w: 3.9, h: 0.85, fontSize: 11, color: "AAAAAA" });
  footer(sld, "555555");
}

// ─── SLIDE 11 — Credit Utilization ────────────────────────────────────────
{
  const sld = pptx.addSlide();
  darkSlide(sld);
  tag(sld, "KNOW YOUR CREDITS", 0.6, 0.35, 5, LIME);
  heading(sld, "Understanding Credit Utilization", 0.6, 0.7, W - 1.2, CREAM, 30);

  // Does offset
  card(sld, 0.5, 1.75, 5.9, 5.2, FOREST, { color: LIME, pt: 1 });
  sld.addText("✅  Credit DOES Offset", { x: 0.7, y: 1.9, w: 5.5, h: 0.5, fontSize: 18, bold: true, color: LIME_L });
  sld.addText("Federal Income Tax From:", { x: 0.7, y: 2.45, w: 5.5, h: 0.3, fontSize: 11, color: "888888" });
  const doesOffset = ["K-1 income (pass-through)", "Spouse's W-2 income", "Investment income (interest, dividends, capital gains)", "Rental real estate income", "Other pass-through businesses", "Schedule C income (consulting, side hustles)"];
  bullet(sld, doesOffset, 0.7, 2.8, 5.5, 3.5, CREAM, 12);

  // Does NOT offset
  card(sld, 6.65, 1.75, 6.2, 2.3, "3D0000", { color: "AA0000", pt: 1 });
  sld.addText("❌  Credit Does NOT Offset", { x: 6.85, y: 1.9, w: 5.8, h: 0.5, fontSize: 18, bold: true, color: RED });
  const doesNot = ["W-2 payroll withholding", "Self-employment tax", "Social Security / Medicare (FICA)", "Net Investment Income Tax (NIIT)"];
  doesNot.forEach((t, i) => {
    sld.addText(`✗  ${t}`, { x: 6.85, y: 2.5 + i * 0.35, w: 5.8, h: 0.3, fontSize: 12, color: "AAAAAA" });
  });

  // QSB payroll
  card(sld, 6.65, 4.25, 6.2, 2.3, FOREST, { color: LIME, pt: 1 });
  sld.addText("Payroll Tax Offset (QSB Only)", { x: 6.85, y: 4.4, w: 5.8, h: 0.45, fontSize: 15, bold: true, color: LIME_L });
  sld.addText("Qualified Small Businesses can offset employer FICA taxes via Form 941:", { x: 6.85, y: 4.9, w: 5.8, h: 0.45, fontSize: 11, color: "AAAAAA" });
  sld.addText("6.2% Social Security  •  1.45% Medicare  •  Total: 7.65% of wages", { x: 6.85, y: 5.4, w: 5.8, h: 0.35, fontSize: 11, bold: true, color: CREAM });
  sld.addText("Material participation in the business required for credit usability", { x: 6.85, y: 5.85, w: 5.8, h: 0.35, fontSize: 10, color: "777777", italic: true });
}

// ─── SLIDE 12 — 4 Reasons to Act Now ─────────────────────────────────────
{
  const sld = pptx.addSlide();
  lightSlide(sld);
  tag(sld, "DON'T DELAY", 0.6, 0.35, 5);
  heading(sld, "4 Reasons to Act Now:", 0.6, 0.7, W - 1.2, DEEP, 34);

  const reasons = [
    { n: "01", title: "Extension ≠ Payment Extension", desc: "Tax liability is due regardless. R&D credits must be calculated before the deadline to reduce what you owe." },
    { n: "02", title: "Quarterly Payment Refunds", desc: "Made quarterly payments without factoring R&D credits? You've likely overpaid. Recover that cash immediately." },
    { n: "03", title: "Cash Flow Arbitrage", desc: "Some underpay and accept penalties. R&D credits eliminate this trade-off entirely — no penalty needed." },
    { n: "04", title: "Cost of Waiting", desc: "Every day means overpaid taxes with the IRS or penalties accumulating that credits would eliminate." },
  ];
  reasons.forEach((r, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.4 + col * 6.45;
    const y = 1.85 + row * 2.45;
    const isLast = i === 3;
    card(sld, x, y, 6.2, 2.2, isLast ? FOREST : "F5F0E4", { color: isLast ? LIME : "C8C0A8", pt: 1 });
    sld.addText(r.n, { x: x + 0.2, y: y + 0.15, w: 0.8, h: 1.0, fontSize: 36, bold: true, color: isLast ? "3DB87A33" : "1B433233", fontFace: "Arial Black", valign: "middle" });
    sld.addText(r.title, { x: x + 1.15, y: y + 0.2, w: 4.8, h: 0.55, fontSize: 16, bold: true, color: isLast ? CREAM : FOREST });
    sld.addText(r.desc, { x: x + 1.15, y: y + 0.78, w: 4.8, h: 1.0, fontSize: 12, color: isLast ? "AAAAAA" : GREY });
  });
}

// ─── SLIDE 13 — Pricing ───────────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  darkSlide(sld);
  tag(sld, "NO UPFRONT COST. NO HIDDEN FEES.", 0.6, 0.35, W - 1.2, LIME);
  heading(sld, "Simple, Transparent Pricing", 0.6, 0.7, W - 1.2, CREAM, 34);

  // Success-based fee card (highlighted)
  card(sld, 0.4, 1.75, 4.3, 5.2, FOREST, { color: LIME, pt: 2 });
  sld.addText("SUCCESS-BASED FEE", { x: 0.6, y: 1.95, w: 3.9, h: 0.3, fontSize: 10, bold: true, color: LIME_L, charSpacing: 2 });
  sld.addText("15–20%", { x: 0.6, y: 2.35, w: 3.9, h: 1.2, fontSize: 54, bold: true, color: LIME, fontFace: "Arial Black" });
  sld.addText("of credits claimed", { x: 0.6, y: 3.55, w: 3.9, h: 0.35, fontSize: 12, color: "888888" });
  sld.addText("✓  Paid over 12 months — cash flow friendly", { x: 0.6, y: 4.1, w: 3.9, h: 0.4, fontSize: 12, color: CREAM });
  sld.addText("✓  Fee scales down with additional Mainstreet/Bench services", { x: 0.6, y: 4.55, w: 3.9, h: 0.55, fontSize: 12, color: CREAM });

  // What's included card
  card(sld, 4.95, 1.75, 4.3, 5.2, "1A2E22", { color: LIME, pt: 1 });
  sld.addText("WHAT'S INCLUDED", { x: 5.15, y: 1.95, w: 3.9, h: 0.3, fontSize: 10, bold: true, color: LIME_L, charSpacing: 2 });
  const included = ["IRS-ready documentation & filing", "Dedicated relationship manager", "$1M IRS Audit Protection\n(on timely filed returns)", "Sec. 174 specialist guidance"];
  included.forEach((item, i) => {
    sld.addText(`✓  ${item}`, { x: 5.15, y: 2.45 + i * 1.0, w: 3.9, h: 0.85, fontSize: 12, color: CREAM });
  });

  // vs Alternatives card
  card(sld, 9.5, 1.75, 3.4, 5.2, "111111", { color: "444444", pt: 1 });
  sld.addText("VS. ALTERNATIVES", { x: 9.7, y: 1.95, w: 3.0, h: 0.3, fontSize: 10, bold: true, color: "888888", charSpacing: 2 });
  sld.addText("MainStreet", { x: 9.7, y: 2.45, w: 3.0, h: 0.4, fontSize: 14, bold: true, color: CREAM });
  sld.addText(`✓  15–20% success fee only\n✓  No upfront fees`, { x: 9.7, y: 2.9, w: 3.0, h: 0.7, fontSize: 11, color: LIME_L });
  sld.addText("Traditional CPA Firms", { x: 9.7, y: 3.85, w: 3.0, h: 0.4, fontSize: 14, bold: true, color: "888888" });
  sld.addText(`✕  25–35% + hourly billing\n✕  Upfront retainers common\n✕  Audit risk falls on you`, { x: 9.7, y: 4.3, w: 3.0, h: 1.1, fontSize: 11, color: "666666" });
  footer(sld, "555555");
}

// ─── SLIDE 14 — Closing ───────────────────────────────────────────────────
{
  const sld = pptx.addSlide();
  darkSlide(sld);
  sld.addText("Ready to get started?", { x: 0.6, y: 1.8, w: W - 1.2, h: 1.1, fontSize: 52, bold: true, color: CREAM, fontFace: "Arial Black", align: "center" });
  sld.addText("Connect your payroll in 5 minutes and see exactly what credits you qualify for.", {
    x: 1.0, y: 3.0, w: W - 2.0, h: 0.6, fontSize: 16, color: "AAAAAA", align: "center"
  });
  // CTA button
  card(sld, 4.3, 3.9, 4.7, 0.85, LIME);
  sld.addText("Discover Your Credits →", { x: 4.3, y: 3.9, w: 4.7, h: 0.85, fontSize: 16, bold: true, color: DEEP, align: "center", valign: "middle" });

  sld.addText("Hear from our clients...", { x: 0.6, y: 5.5, w: W - 1.2, h: 0.4, fontSize: 13, color: "555555", align: "center", italic: true });
  footer(sld, "444444");
}

// ─── Save ─────────────────────────────────────────────────────────────────
const outPath = "/home/runner/workspace/MainStreet_RD_Tax_Credit_Deck.pptx";
await pptx.writeFile({ fileName: outPath });
console.log("✅  Saved to:", outPath);
