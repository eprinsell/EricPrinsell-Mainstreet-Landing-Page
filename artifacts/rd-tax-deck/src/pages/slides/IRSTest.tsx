export default function IRSTest() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute top-0 left-0 right-0 h-[0.5vh]" style={{ background: "linear-gradient(90deg, #1B4332, #3DB87A, #1B4332)" }} />

      <div className="flex flex-col h-full px-[6vw] py-[5vh]">
        <div className="mb-[3vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1vh]" style={{ color: "#3DB87A" }}>IRS Section 41</div>
          <h2 className="font-display text-[3.8vw] leading-tight font-extrabold tracking-tight" style={{ color: "#0D1F17" }}>The IRS 4-Part Test</h2>
          <p className="text-[1.5vw] mt-[0.8vh]" style={{ color: "#6B7280" }}>Activities must satisfy all four criteria to qualify as Qualified Research Expenses (QREs).</p>
        </div>

        <div className="grid grid-cols-2 gap-[2vw] flex-1">
          <div className="p-[2.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[3vw] h-[3vw] rounded-full flex items-center justify-center font-display font-extrabold text-[1.4vw]" style={{ background: "#3DB87A", color: "#0D1F17" }}>01</div>
              <div>
                <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Permitted Purpose</div>
                <div className="text-[1.3vw]" style={{ color: "#7EEAA8" }}>New or Improved Business Component</div>
              </div>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>New software features &amp; capabilities</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Improved manufacturing processes</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Novel product design &amp; prototyping</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Enhanced algorithms or formulas</span></div>
            </div>
          </div>

          <div className="p-[2.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[3vw] h-[3vw] rounded-full flex items-center justify-center font-display font-extrabold text-[1.4vw]" style={{ background: "#3DB87A", color: "#0D1F17" }}>02</div>
              <div>
                <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Technological in Nature</div>
                <div className="text-[1.3vw]" style={{ color: "#7EEAA8" }}>Hard Science Foundation</div>
              </div>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Computer &amp; software engineering</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Mechanical &amp; electrical engineering</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Physics &amp; material sciences</span></div>
            </div>
          </div>

          <div className="p-[2.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[3vw] h-[3vw] rounded-full flex items-center justify-center font-display font-extrabold text-[1.4vw]" style={{ background: "#3DB87A", color: "#0D1F17" }}>03</div>
              <div>
                <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Elimination of Uncertainty</div>
                <div className="text-[1.3vw]" style={{ color: "#7EEAA8" }}>Technical Uncertainty Must Exist</div>
              </div>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>"Can we build this?"</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>"Will it perform at scale?"</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>"What approach works?"</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>"Is it technically sound?"</span></div>
            </div>
          </div>

          <div className="p-[2.5vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="flex items-center gap-[1vw] mb-[2vh]">
              <div className="w-[3vw] h-[3vw] rounded-full flex items-center justify-center font-display font-extrabold text-[1.4vw]" style={{ background: "#3DB87A", color: "#0D1F17" }}>04</div>
              <div>
                <div className="font-display font-bold text-[1.8vw]" style={{ color: "#F0EAD8" }}>Process of Experimentation</div>
                <div className="text-[1.3vw]" style={{ color: "#7EEAA8" }}>Systematic Trial &amp; Evaluation</div>
              </div>
            </div>
            <div className="flex flex-col gap-[1vh]">
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Prototype &amp; A/B testing</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Simulation &amp; modeling</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Iterative sprint development</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Trial-and-error evaluation</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
