export default function Pricing() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#0D1F17" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(61,184,122,0.12) 0%, transparent 55%)" }} />

      <div className="relative flex flex-col h-full px-[7vw] py-[5.5vh]">
        <div className="mb-[3.5vh] text-center">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1vh]" style={{ color: "#3DB87A" }}>No Upfront Cost. No Hidden Fees.</div>
          <h2 className="font-display text-[4vw] leading-tight font-extrabold tracking-tight" style={{ color: "#F0EAD8" }}>Simple, Transparent Pricing</h2>
        </div>

        <div className="grid grid-cols-3 gap-[2.5vw] flex-1">
          <div className="col-span-1 flex flex-col p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0A3018)", border: "2px solid #3DB87A" }}>
            <div className="font-bold text-[1.3vw] tracking-[0.15em] uppercase mb-[1.5vh]" style={{ color: "#7EEAA8" }}>Success-Based Fee</div>
            <div className="font-display font-extrabold mb-[0.5vh]" style={{ fontSize: "5.5vw", color: "#3DB87A", lineHeight: 1 }}>15–20%</div>
            <div className="text-[1.4vw] mb-[3vh]" style={{ color: "rgba(240,234,216,0.6)" }}>of credits claimed</div>
            <div className="flex flex-col gap-[1.5vh]">
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[1.3vw]" style={{ color: "#3DB87A" }}>✓</span>
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Paid over 12 months — cash flow friendly</span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[1.3vw]" style={{ color: "#3DB87A" }}>✓</span>
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Fee scales down with additional Mainstreet/Bench services</span>
              </div>
            </div>
          </div>

          <div className="col-span-1 flex flex-col p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.07)", border: "1.5px solid rgba(61,184,122,0.2)" }}>
            <div className="font-bold text-[1.3vw] tracking-[0.15em] uppercase mb-[2vh]" style={{ color: "#7EEAA8" }}>What's Included</div>
            <div className="flex flex-col gap-[1.5vh] flex-1">
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[1.3vw] shrink-0" style={{ color: "#3DB87A" }}>✓</span>
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>IRS-ready documentation &amp; filing</span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[1.3vw] shrink-0" style={{ color: "#3DB87A" }}>✓</span>
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Dedicated relationship manager</span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[1.3vw] shrink-0" style={{ color: "#3DB87A" }}>✓</span>
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>$1M IRS Audit Protection (timely filed returns)</span>
              </div>
              <div className="flex items-start gap-[0.8vw]">
                <span className="text-[1.3vw] shrink-0" style={{ color: "#3DB87A" }}>✓</span>
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Sec. 174 specialist guidance</span>
              </div>
            </div>
          </div>

          <div className="col-span-1 flex flex-col p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(240,234,216,0.04)", border: "1.5px solid rgba(240,234,216,0.1)" }}>
            <div className="font-bold text-[1.3vw] tracking-[0.15em] uppercase mb-[2vh]" style={{ color: "rgba(240,234,216,0.5)" }}>vs. Alternatives</div>
            <div className="flex flex-col gap-[2.5vh]">
              <div>
                <div className="font-bold text-[1.5vw] mb-[1.2vh]" style={{ color: "#F0EAD8" }}>MainStreet</div>
                <div className="flex items-center gap-[0.8vw] mb-[0.8vh]"><span style={{ color: "#3DB87A" }}>✓</span><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.75)" }}>15–20% success fee only</span></div>
                <div className="flex items-center gap-[0.8vw]"><span style={{ color: "#3DB87A" }}>✓</span><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.75)" }}>No upfront fees</span></div>
              </div>
              <div style={{ borderTop: "1px solid rgba(240,234,216,0.1)", paddingTop: "2vh" }}>
                <div className="font-bold text-[1.5vw] mb-[1.2vh]" style={{ color: "rgba(240,234,216,0.6)" }}>Traditional CPA Firms</div>
                <div className="flex items-center gap-[0.8vw] mb-[0.8vh]"><span style={{ color: "#FCA5A5" }}>✕</span><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.5)" }}>25–35% + hourly billing</span></div>
                <div className="flex items-center gap-[0.8vw] mb-[0.8vh]"><span style={{ color: "#FCA5A5" }}>✕</span><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.5)" }}>Upfront retainers common</span></div>
                <div className="flex items-center gap-[0.8vw]"><span style={{ color: "#FCA5A5" }}>✕</span><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.5)" }}>Audit risk falls on you</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-[2vh] flex items-center gap-[3vw]" style={{ color: "rgba(240,234,216,0.35)", fontSize: "1.4vw" }}>
          <span>mainstreet.com</span>
          <span>•</span>
          <span>Confidential</span>
        </div>
      </div>
    </div>
  );
}
