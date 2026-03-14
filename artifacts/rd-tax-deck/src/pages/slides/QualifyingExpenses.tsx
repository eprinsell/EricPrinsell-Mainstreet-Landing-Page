export default function QualifyingExpenses() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute top-0 left-0 right-0 h-[0.5vh]" style={{ background: "linear-gradient(90deg, #1B4332, #3DB87A, #1B4332)" }} />

      <div className="flex flex-col h-full px-[7vw] py-[6vh]">
        <div className="mb-[4vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>
            R&D Tax Credit Eligibility
          </div>
          <h2 className="font-display text-[4.5vw] leading-tight font-extrabold tracking-tight" style={{ color: "#0D1F17" }}>
            Qualifying{" "}
            <span style={{ color: "#3DB87A" }}>Expenses</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-[2vw] flex-1">
          <div className="relative rounded-[1.5vw] p-[3vh_2.5vw] flex flex-col justify-between overflow-hidden" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="absolute top-[2.5vh] right-[2vw] font-display font-extrabold opacity-[0.12] text-[5vw] leading-none" style={{ color: "#3DB87A" }}>01</div>
            <div>
              <div className="w-[4vw] h-[4vw] rounded-[1vw] flex items-center justify-center mb-[2vh]" style={{ background: "rgba(61,184,122,0.2)" }}>
                <svg width="2vw" height="2vw" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#3DB87A" strokeWidth="2" strokeLinecap="round"/><circle cx="9" cy="7" r="4" stroke="#3DB87A" strokeWidth="2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="#3DB87A" strokeWidth="2" strokeLinecap="round"/><path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="#3DB87A" strokeWidth="2" strokeLinecap="round"/></svg>
              </div>
              <div className="font-display font-bold text-[1.9vw] mb-[1vh]" style={{ color: "#F0EAD8" }}>Wages for Qualified Roles</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>Salaries for employees directly engaged in R&D activities</div>
            </div>
            <div className="w-[1.8vw] h-[1.8vw] rounded-full flex items-center justify-center" style={{ background: "#3DB87A" }}>
              <svg width="0.9vw" height="0.9vw" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>

          <div className="relative rounded-[1.5vw] p-[3vh_2.5vw] flex flex-col justify-between overflow-hidden" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="absolute top-[2.5vh] right-[2vw] font-display font-extrabold opacity-[0.12] text-[5vw] leading-none" style={{ color: "#3DB87A" }}>02</div>
            <div>
              <div className="w-[4vw] h-[4vw] rounded-[1vw] flex items-center justify-center mb-[2vh]" style={{ background: "rgba(61,184,122,0.2)" }}>
                <svg width="2vw" height="2vw" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="14" rx="2" stroke="#3DB87A" strokeWidth="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke="#3DB87A" strokeWidth="2" strokeLinecap="round"/></svg>
              </div>
              <div className="font-display font-bold text-[1.9vw] mb-[1vh]" style={{ color: "#F0EAD8" }}>Supplies &amp; Materials</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>Physical materials consumed or used in the R&D process</div>
            </div>
            <div className="w-[1.8vw] h-[1.8vw] rounded-full flex items-center justify-center" style={{ background: "#3DB87A" }}>
              <svg width="0.9vw" height="0.9vw" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>

          <div className="relative rounded-[1.5vw] p-[3vh_2.5vw] flex flex-col justify-between overflow-hidden" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="absolute top-[2.5vh] right-[2vw] font-display font-extrabold opacity-[0.12] text-[5vw] leading-none" style={{ color: "#3DB87A" }}>03</div>
            <div>
              <div className="w-[4vw] h-[4vw] rounded-[1vw] flex items-center justify-center mb-[2vh]" style={{ background: "rgba(61,184,122,0.2)" }}>
                <svg width="2vw" height="2vw" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="14" rx="2" stroke="#3DB87A" strokeWidth="2"/><path d="M8 21h8M12 17v4" stroke="#3DB87A" strokeWidth="2" strokeLinecap="round"/></svg>
              </div>
              <div className="font-display font-bold text-[1.9vw] mb-[1vh]" style={{ color: "#F0EAD8" }}>Software / Cloud Services</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>SaaS tools, platforms, and hosting used to develop or test</div>
            </div>
            <div className="w-[1.8vw] h-[1.8vw] rounded-full flex items-center justify-center" style={{ background: "#3DB87A" }}>
              <svg width="0.9vw" height="0.9vw" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>

          <div className="relative rounded-[1.5vw] p-[3vh_2.5vw] flex flex-col justify-between overflow-hidden" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="absolute top-[2.5vh] right-[2vw] font-display font-extrabold opacity-[0.12] text-[5vw] leading-none" style={{ color: "#3DB87A" }}>04</div>
            <div>
              <div className="w-[4vw] h-[4vw] rounded-[1vw] flex items-center justify-center mb-[2vh]" style={{ background: "rgba(61,184,122,0.2)" }}>
                <svg width="2vw" height="2vw" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#3DB87A" strokeWidth="2" strokeLinecap="round"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="#3DB87A" strokeWidth="2" strokeLinecap="round"/></svg>
              </div>
              <div className="font-display font-bold text-[1.9vw] mb-[1vh]" style={{ color: "#F0EAD8" }}>Contractors &amp; Consultants (1099)</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.65)" }}>65% of payments to third-party R&D contractors</div>
            </div>
            <div className="w-[1.8vw] h-[1.8vw] rounded-full flex items-center justify-center" style={{ background: "#3DB87A" }}>
              <svg width="0.9vw" height="0.9vw" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
