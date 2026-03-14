export default function WhatIsRD() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute top-0 right-0 w-[35vw] h-full" style={{ background: "linear-gradient(135deg, #1B4332, #0D1F17)" }} />
      <div className="absolute top-0 right-[35vw] w-[0.3vw] h-full" style={{ background: "#3DB87A" }} />

      <div className="relative flex h-full px-[7vw] py-[7vh] gap-[4vw]">
        <div className="flex flex-col justify-between w-[52vw]">
          <div>
            <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[2vh]" style={{ color: "#3DB87A" }}>
              Overview
            </div>
            <h2 className="font-display text-[4vw] leading-tight font-extrabold tracking-tight mb-[3vh]" style={{ color: "#0D1F17" }}>
              What is the Federal
              <br />
              R&D Tax Credit?
            </h2>
            <p className="text-[1.7vw] leading-relaxed mb-[4vh]" style={{ color: "#4A5568", maxWidth: "46vw" }}>
              A <strong style={{ color: "#1B4332" }}>$22B government tax incentive</strong> that rewards U.S. companies for investments in innovation and technology.
            </p>
            <div className="flex flex-col gap-[2vh]">
              <div className="flex items-start gap-[1.5vw] p-[2vh_2vw] rounded-[1.2vw]" style={{ background: "rgba(27,67,50,0.08)", border: "1.5px solid rgba(27,67,50,0.15)" }}>
                <div className="w-[2.5vw] h-[2.5vw] rounded-full flex items-center justify-center shrink-0 mt-[0.2vh]" style={{ background: "#1B4332" }}>
                  <svg width="1.2vw" height="1.2vw" viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="#7EEAA8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div>
                  <div className="font-bold text-[1.6vw] mb-[0.4vh]" style={{ color: "#1B4332" }}>Dollar-for-Dollar Reduction</div>
                  <div className="text-[1.4vw]" style={{ color: "#6B7280" }}>of Income Tax Liability owed</div>
                </div>
              </div>
              <div className="flex items-start gap-[1.5vw] p-[2vh_2vw] rounded-[1.2vw]" style={{ background: "rgba(27,67,50,0.08)", border: "1.5px solid rgba(27,67,50,0.15)" }}>
                <div className="w-[2.5vw] h-[2.5vw] rounded-full flex items-center justify-center shrink-0 mt-[0.2vh]" style={{ background: "#1B4332" }}>
                  <svg width="1.2vw" height="1.2vw" viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="#7EEAA8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div>
                  <div className="font-bold text-[1.6vw] mb-[0.4vh]" style={{ color: "#1B4332" }}>Carryforward Credits</div>
                  <div className="text-[1.4vw]" style={{ color: "#6B7280" }}>Up to 20 years</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center w-[30vw] pl-[3vw]">
          <div className="text-[1.3vw] font-bold tracking-[0.18em] uppercase mb-[3vh]" style={{ color: "#7EEAA8" }}>
            Highly Qualified Roles
          </div>
          <div className="flex flex-col gap-[1.8vh]">
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} />
              <span className="text-[1.7vw] font-medium" style={{ color: "#F0EAD8" }}>C-Suite &amp; Executives</span>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} />
              <span className="text-[1.7vw] font-medium" style={{ color: "#F0EAD8" }}>Project Managers</span>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} />
              <span className="text-[1.7vw] font-medium" style={{ color: "#F0EAD8" }}>Engineers</span>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} />
              <span className="text-[1.7vw] font-medium" style={{ color: "#F0EAD8" }}>Product Development</span>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} />
              <span className="text-[1.7vw] font-medium" style={{ color: "#F0EAD8" }}>Quality Assurance</span>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} />
              <span className="text-[1.7vw] font-medium" style={{ color: "#F0EAD8" }}>Software Developers</span>
            </div>
            <div className="flex items-center gap-[1.2vw]">
              <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} />
              <span className="text-[1.7vw] font-medium" style={{ color: "#F0EAD8" }}>Scientists</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
