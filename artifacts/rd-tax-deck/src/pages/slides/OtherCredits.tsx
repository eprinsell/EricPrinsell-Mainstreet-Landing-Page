export default function OtherCredits() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute left-0 top-0 bottom-0 w-[0.8vw]" style={{ background: "linear-gradient(180deg, #3DB87A, #1B4332)" }} />

      <div className="flex flex-col h-full pl-[8vw] pr-[7vw] py-[6vh]">
        <div className="mb-[4.5vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>Beyond the Federal Credit</div>
          <h2 className="font-display text-[4vw] leading-tight font-extrabold tracking-tight" style={{ color: "#0D1F17" }}>Other Ways to Utilize Tax Credits</h2>
        </div>

        <div className="grid grid-cols-2 gap-[3vw] flex-1">
          <div className="flex flex-col p-[3.5vh_3vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="font-display font-bold text-[2.2vw] mb-[3vh]" style={{ color: "#F0EAD8" }}>Payroll Tax Credit</div>
            <p className="text-[1.5vw] leading-relaxed mb-[3vh]" style={{ color: "rgba(240,234,216,0.7)" }}>
              Qualified Small Businesses (QSB) can offset their "Employer Portion" of FICA payroll taxes (SS &amp; Med)
            </p>
            <div className="font-bold text-[1.4vw] mb-[2vh]" style={{ color: "#7EEAA8" }}>A QSB is any business that has:</div>
            <div className="flex flex-col gap-[1.5vh]">
              <div className="flex items-start gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0 mt-[1vh]" style={{ background: "#3DB87A" }} />
                <span className="text-[1.5vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Less than $5 million in annual gross receipts</span>
              </div>
              <div className="flex items-start gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0 mt-[1vh]" style={{ background: "#3DB87A" }} />
                <span className="text-[1.5vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Less than 5 years of R&D expenses</span>
              </div>
              <div className="flex items-start gap-[1vw]">
                <div className="w-[0.5vw] h-[0.5vw] rounded-full shrink-0 mt-[1vh]" style={{ background: "#3DB87A" }} />
                <span className="text-[1.5vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Qualifying research expenses</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col p-[3.5vh_3vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="font-display font-bold text-[2.2vw] mb-[3vh]" style={{ color: "#F0EAD8" }}>State Tax Credit</div>
            <p className="text-[1.5vw] leading-relaxed mb-[4vh]" style={{ color: "rgba(240,234,216,0.7)" }}>
              In addition to the federal R&D tax credit, 36 states currently offer a state-level R&D tax credit.
            </p>
            <div className="p-[2.5vh_2vw] rounded-[1.2vw] text-center" style={{ background: "rgba(61,184,122,0.15)", border: "1px solid rgba(61,184,122,0.3)" }}>
              <div className="font-display font-extrabold mb-[1vh]" style={{ fontSize: "4.5vw", color: "#3DB87A" }}>20%+</div>
              <div className="text-[1.5vw]" style={{ color: "rgba(240,234,216,0.7)" }}>of expenses recovered to offset various tax liabilities</div>
            </div>
            <p className="text-[1.4vw] leading-relaxed mt-[3vh]" style={{ color: "rgba(240,234,216,0.5)" }}>
              Companies can stack federal + state credits for maximum benefit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
