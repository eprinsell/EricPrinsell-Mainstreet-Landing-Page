export default function CreditUtilization() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#0D1F17" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 15% 80%, rgba(61,184,122,0.1) 0%, transparent 50%)" }} />

      <div className="relative flex flex-col h-full px-[7vw] py-[5.5vh]">
        <div className="mb-[3.5vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1vh]" style={{ color: "#3DB87A" }}>Know Your Credits</div>
          <h2 className="font-display text-[3.8vw] leading-tight font-extrabold tracking-tight" style={{ color: "#F0EAD8" }}>Understanding Credit Utilization</h2>
        </div>

        <div className="grid grid-cols-2 gap-[2.5vw] flex-1">
          <div className="p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.1)", border: "1.5px solid rgba(61,184,122,0.3)" }}>
            <div className="flex items-center gap-[1vw] mb-[2.5vh]">
              <span className="text-[1.8vw]">✅</span>
              <div className="font-display font-bold text-[2vw]" style={{ color: "#7EEAA8" }}>Credit DOES Offset</div>
            </div>
            <div className="font-semibold text-[1.4vw] mb-[2vh]" style={{ color: "rgba(240,234,216,0.6)" }}>Federal Income Tax From:</div>
            <div className="flex flex-col gap-[1.3vh]">
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.8)" }}>K-1 income (pass-through)</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Spouse's W-2 income</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Investment income (interest, dividends, capital gains)</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Rental real estate income</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Other pass-through businesses</span></div>
              <div className="flex items-center gap-[0.8vw]"><div className="w-[0.4vw] h-[0.4vw] rounded-full shrink-0" style={{ background: "#3DB87A" }} /><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.8)" }}>Schedule C income (consulting, side hustles)</span></div>
            </div>
          </div>

          <div className="flex flex-col gap-[2.5vh]">
            <div className="p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(220,38,38,0.08)", border: "1.5px solid rgba(220,38,38,0.2)" }}>
              <div className="flex items-center gap-[1vw] mb-[2vh]">
                <span className="text-[1.8vw]">❌</span>
                <div className="font-display font-bold text-[2vw]" style={{ color: "#FCA5A5" }}>Credit Does NOT Offset</div>
              </div>
              <div className="flex flex-col gap-[1.2vh]">
                <div className="flex items-center gap-[0.8vw]"><span className="text-[1.3vw]" style={{ color: "#FCA5A5" }}>✗</span><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.7)" }}>W-2 payroll withholding</span></div>
                <div className="flex items-center gap-[0.8vw]"><span className="text-[1.3vw]" style={{ color: "#FCA5A5" }}>✗</span><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Self-employment tax</span></div>
                <div className="flex items-center gap-[0.8vw]"><span className="text-[1.3vw]" style={{ color: "#FCA5A5" }}>✗</span><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Social Security / Medicare (FICA)</span></div>
                <div className="flex items-center gap-[0.8vw]"><span className="text-[1.3vw]" style={{ color: "#FCA5A5" }}>✗</span><span className="text-[1.45vw]" style={{ color: "rgba(240,234,216,0.7)" }}>Net Investment Income Tax (NIIT)</span></div>
              </div>
            </div>

            <div className="p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(61,184,122,0.1)", border: "1.5px solid rgba(61,184,122,0.25)" }}>
              <div className="font-display font-bold text-[1.8vw] mb-[2vh]" style={{ color: "#7EEAA8" }}>Payroll Tax Offset (QSB Only)</div>
              <p className="text-[1.4vw] leading-relaxed mb-[1.5vh]" style={{ color: "rgba(240,234,216,0.7)" }}>Qualified Small Businesses can offset employer FICA taxes via Form 941:</p>
              <div className="flex gap-[2vw] mb-[1.5vh]">
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>6.2% Social Security</span>
                <span style={{ color: "rgba(240,234,216,0.3)" }}>•</span>
                <span className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.8)" }}>1.45% Medicare</span>
                <span style={{ color: "rgba(240,234,216,0.3)" }}>•</span>
                <span className="font-bold text-[1.4vw]" style={{ color: "#F0EAD8" }}>7.65% total</span>
              </div>
              <p className="text-[1.35vw]" style={{ color: "rgba(240,234,216,0.5)" }}>Material participation in the business required for credit usability</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
