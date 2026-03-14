export default function MAReadiness() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute top-0 right-0 w-[40vw] h-full" style={{ background: "linear-gradient(135deg, #0D1F17, #1B4332)" }} />

      <div className="relative flex h-full px-[7vw] py-[6vh] gap-[4vw]">
        <div className="flex flex-col w-[50vw]">
          <div className="mb-[3vh]">
            <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>
              M&amp;A Impact
            </div>
            <h2 className="font-display text-[3.8vw] leading-tight font-extrabold tracking-tight mb-[2.5vh]" style={{ color: "#0D1F17" }}>
              M&amp;A Readiness +
              <br />
              Credit Utilization
            </h2>
          </div>

          <div className="flex items-end gap-[1vw] mb-[3vh] p-[2.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(27,67,50,0.08)", border: "1.5px solid rgba(27,67,50,0.15)" }}>
            <div className="font-display font-extrabold leading-none" style={{ color: "#1B4332", fontSize: "6vw" }}>$1M+</div>
            <div className="pb-[0.5vw]">
              <div className="font-semibold text-[1.6vw]" style={{ color: "#1B4332" }}>Average financial</div>
              <div className="text-[1.5vw]" style={{ color: "#6B7280" }}>impact at exit</div>
            </div>
          </div>

          <div className="mb-[2vh]">
            <div className="font-bold text-[1.6vw] mb-[2vh]" style={{ color: "#3DB87A" }}>M&amp;A Ready? Restate Your Financials Fast.</div>
            <p className="text-[1.5vw] leading-relaxed mb-[2vh]" style={{ color: "#4A5568" }}>
              R&D tax credits directly improve EBITDA and valuation. MainStreet helps you restate prior year-end financials and P&L statements.
            </p>
            <div className="flex flex-col gap-[1.5vh]">
              <div className="flex items-start gap-[1vw]">
                <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0 mt-[0.3vh]" style={{ background: "#3DB87A" }}>
                  <svg width="0.8vw" height="0.8vw" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="text-[1.5vw]" style={{ color: "#374151" }}>Meaningfully increases your EBITDA multiple and exit valuation</span>
              </div>
              <div className="flex items-start gap-[1vw]">
                <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0 mt-[0.3vh]" style={{ background: "#3DB87A" }}>
                  <svg width="0.8vw" height="0.8vw" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="text-[1.5vw]" style={{ color: "#374151" }}>Fast financial restatement — days, not months</span>
              </div>
              <div className="flex items-start gap-[1vw]">
                <div className="w-[1.5vw] h-[1.5vw] rounded-full flex items-center justify-center shrink-0 mt-[0.3vh]" style={{ background: "#3DB87A" }}>
                  <svg width="0.8vw" height="0.8vw" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <span className="text-[1.5vw]" style={{ color: "#374151" }}>CPA-ready documentation for due diligence</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center w-[36vw] pl-[2vw] gap-[3vh]">
          <div className="p-[3vh_2.5vw] rounded-[1.5vw] text-center" style={{ background: "rgba(61,184,122,0.15)", border: "1.5px solid rgba(61,184,122,0.3)" }}>
            <div className="font-display font-extrabold text-[3.5vw] mb-[1vh]" style={{ color: "#3DB87A" }}>↑ EBITDA</div>
            <div className="text-[1.5vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Higher valuation multiple at exit</div>
          </div>

          <div className="p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.1)", border: "1px solid rgba(61,184,122,0.2)" }}>
            <div className="font-bold text-[1.2vw] tracking-[0.15em] uppercase mb-[1.5vh]" style={{ color: "#3DB87A" }}>How (C) Corps Use the Credit</div>
            <p className="text-[1.4vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.8)" }}>
              Offsets <strong style={{ color: "#F0EAD8" }}>Line 13 — Total Tax</strong> on Form 1120
            </p>
          </div>

          <div className="p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.1)", border: "1px solid rgba(61,184,122,0.2)" }}>
            <div className="font-bold text-[1.2vw] tracking-[0.15em] uppercase mb-[1.5vh]" style={{ color: "#3DB87A" }}>How (S) Corp Owners Use the Credit</div>
            <p className="text-[1.4vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.8)" }}>
              Offsets <span style={{ color: "#7EEAA8" }}>personal federal income tax</span> on <strong style={{ color: "#F0EAD8" }}>Form 1040, Line 18</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
