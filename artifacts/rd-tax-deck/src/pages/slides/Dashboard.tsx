export default function Dashboard() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#0D1F17" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 80% 20%, rgba(61,184,122,0.12) 0%, transparent 50%)" }} />

      <div className="relative flex flex-col h-full px-[7vw] py-[6vh]">
        <div className="mb-[4vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>Your Account</div>
          <h2 className="font-display text-[4vw] leading-tight font-extrabold tracking-tight" style={{ color: "#F0EAD8" }}>
            Your Client Dashboard:
            <span style={{ color: "#3DB87A" }}> Everything in One Place</span>
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-[2vw] flex-1">
          <div className="flex flex-col gap-[1.2vh] p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.08)", border: "1px solid rgba(61,184,122,0.2)" }}>
            <div className="text-[2.5vw]">📊</div>
            <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Tax Credits Dashboard</div>
            <div className="text-[1.45vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>Track your credit status and history in real time.</div>
          </div>

          <div className="flex flex-col gap-[1.2vh] p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.08)", border: "1px solid rgba(61,184,122,0.2)" }}>
            <div className="text-[2.5vw]">💸</div>
            <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Credits Redemption</div>
            <div className="text-[1.45vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>Apply credits against payroll or income taxes.</div>
          </div>

          <div className="flex flex-col gap-[1.2vh] p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.08)", border: "1px solid rgba(61,184,122,0.2)" }}>
            <div className="text-[2.5vw]">📁</div>
            <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Document Center</div>
            <div className="text-[1.45vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>All MainStreet-generated forms and uploads in one place.</div>
          </div>

          <div className="flex flex-col gap-[1.2vh] p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.08)", border: "1px solid rgba(61,184,122,0.2)" }}>
            <div className="text-[2.5vw]">🔗</div>
            <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Payroll Connections</div>
            <div className="text-[1.45vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>Syncs with Gusto, ADP, Rippling, and more.</div>
          </div>

          <div className="flex flex-col gap-[1.2vh] p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.08)", border: "1px solid rgba(61,184,122,0.2)" }}>
            <div className="text-[2.5vw]">👥</div>
            <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Team Access</div>
            <div className="text-[1.45vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>Invite your CPA or team members to collaborate.</div>
          </div>

          <div className="flex flex-col items-center justify-center gap-[1.5vh] p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "linear-gradient(135deg, #1B4332, #3DB87A)" }}>
            <div className="font-display font-extrabold text-[2vw] text-center" style={{ color: "#0D1F17" }}>$1M IRS Audit Protection</div>
            <div className="text-[1.45vw] text-center" style={{ color: "rgba(13,31,23,0.75)" }}>On timely filed returns</div>
          </div>
        </div>

        <div className="mt-[2.5vh] flex items-center gap-[3vw]" style={{ color: "rgba(240,234,216,0.35)", fontSize: "1.4vw" }}>
          <span>mainstreet.com</span>
          <span>•</span>
          <span>Confidential</span>
        </div>
      </div>
    </div>
  );
}
