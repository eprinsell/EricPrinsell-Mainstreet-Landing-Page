export default function Deadlines() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#0D1F17" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 15% 50%, rgba(61,184,122,0.12) 0%, transparent 55%)" }} />

      <div className="relative flex flex-col h-full px-[7vw] py-[6vh]">
        <div className="mb-[4vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>
            Timing Matters
          </div>
          <h2 className="font-display text-[4vw] leading-tight font-extrabold tracking-tight" style={{ color: "#F0EAD8" }}>
            Critical Deadlines &amp; Opportunities
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-[3vw] flex-1">
          <div className="flex flex-col p-[3.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0A2E1A)" }}>
            <div className="flex items-center gap-[1vw] mb-[2.5vh]">
              <div className="text-[2.5vw]">⏰</div>
              <div className="font-display font-extrabold text-[2.5vw]" style={{ color: "#F0EAD8" }}>3-Year Lookback</div>
            </div>
            <p className="text-[1.5vw] leading-relaxed mb-[3vh]" style={{ color: "rgba(240,234,216,0.7)" }}>
              Federal R&D Tax Credit 'lookback' aligns with open tax years. Direct IRS refunds available for:
            </p>
            <div className="flex flex-col gap-[1.8vh] mb-[3vh]">
              <div className="flex items-center gap-[1.2vw]">
                <div className="w-[1.8vw] h-[1.8vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(61,184,122,0.2)" }}>
                  <svg width="0.9vw" height="0.9vw" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#7EEAA8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="font-bold text-[1.7vw]" style={{ color: "#F0EAD8" }}>2022 tax year</span>
              </div>
              <div className="flex items-center gap-[1.2vw]">
                <div className="w-[1.8vw] h-[1.8vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(61,184,122,0.2)" }}>
                  <svg width="0.9vw" height="0.9vw" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#7EEAA8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="font-bold text-[1.7vw]" style={{ color: "#F0EAD8" }}>2023 tax year</span>
              </div>
              <div className="flex items-center gap-[1.2vw]">
                <div className="w-[1.8vw] h-[1.8vw] rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(61,184,122,0.2)" }}>
                  <svg width="0.9vw" height="0.9vw" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#7EEAA8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="font-bold text-[1.7vw]" style={{ color: "#F0EAD8" }}>2024 tax year</span>
              </div>
            </div>
            <p className="text-[1.4vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.55)" }}>
              Use this cash injection to fund future innovation or hire your next rockstar employee.
            </p>
          </div>

          <div className="flex flex-col gap-[2.5vh]">
            <div className="p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "#3DB87A" }}>
              <div className="flex items-center gap-[1vw] mb-[1.5vh]">
                <span className="text-[1.8vw]">🚨</span>
                <span className="font-bold text-[1.4vw] tracking-[0.15em] uppercase" style={{ color: "rgba(13,31,23,0.8)" }}>Urgent Deadline</span>
              </div>
              <div className="font-display font-extrabold text-[4vw] leading-none mb-[1vh]" style={{ color: "#0D1F17" }}>July 4, 2026</div>
              <div className="font-semibold text-[1.6vw]" style={{ color: "rgba(13,31,23,0.75)" }}>OBBBA Section 174 Amendment</div>
            </div>

            <div className="p-[2.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.1)", border: "1.5px solid rgba(61,184,122,0.25)" }}>
              <div className="font-bold text-[1.3vw] tracking-[0.15em] uppercase mb-[1.5vh]" style={{ color: "#3DB87A" }}>Who Qualifies</div>
              <p className="text-[1.5vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.8)" }}>
                Small businesses with average gross receipts under <strong style={{ color: "#F0EAD8" }}>$31M</strong> (prior three years)
              </p>
            </div>

            <div className="p-[2.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(240,234,216,0.06)", border: "1.5px solid rgba(240,234,216,0.12)" }}>
              <div className="font-bold text-[1.3vw] tracking-[0.15em] uppercase mb-[1.5vh]" style={{ color: "rgba(240,234,216,0.5)" }}>What You Gain</div>
              <p className="text-[1.5vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.75)" }}>
                Immediate deduction + direct IRS refunds for overpaid taxes from forced amortization
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
