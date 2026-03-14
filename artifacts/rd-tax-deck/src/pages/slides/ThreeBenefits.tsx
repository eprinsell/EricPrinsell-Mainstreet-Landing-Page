export default function ThreeBenefits() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute left-0 top-0 bottom-0 w-[0.8vw]" style={{ background: "linear-gradient(180deg, #3DB87A, #1B4332)" }} />

      <div className="flex flex-col h-full pl-[8vw] pr-[7vw] py-[6vh]">
        <div className="mb-[4vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>
            Why Act Now
          </div>
          <h2 className="font-display text-[4vw] leading-tight font-extrabold tracking-tight" style={{ color: "#0D1F17" }}>
            Three Immediate Benefits
          </h2>
        </div>

        <div className="flex flex-col gap-[2.5vh] flex-1">
          <div className="flex items-start gap-[2.5vw] p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(27,67,50,0.07)", border: "1.5px solid rgba(27,67,50,0.12)" }}>
            <div className="w-[5vw] h-[5vw] rounded-full flex items-center justify-center shrink-0 font-display font-extrabold text-[2.2vw]" style={{ background: "#1B4332", color: "#F0EAD8" }}>
              1
            </div>
            <div>
              <div className="font-display font-bold text-[2vw] mb-[0.8vh]" style={{ color: "#1B4332" }}>Restate Year-End Financials</div>
              <div className="text-[1.6vw] leading-relaxed" style={{ color: "#4A5568" }}>Show better P&L and balance sheet data — more attractive for outside investors or your next capital raise</div>
            </div>
          </div>

          <div className="flex items-start gap-[2.5vw] p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(27,67,50,0.07)", border: "1.5px solid rgba(27,67,50,0.12)" }}>
            <div className="w-[5vw] h-[5vw] rounded-full flex items-center justify-center shrink-0 font-display font-extrabold text-[2.2vw]" style={{ background: "#1B4332", color: "#F0EAD8" }}>
              2
            </div>
            <div>
              <div className="font-display font-bold text-[2vw] mb-[0.8vh]" style={{ color: "#1B4332" }}>Increase Creditworthiness</div>
              <div className="text-[1.6vw] leading-relaxed" style={{ color: "#4A5568" }}>Stronger financials improve your position with banks and lenders for future investment opportunities</div>
            </div>
          </div>

          <div className="flex items-start gap-[2.5vw] p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(135deg, #1B4332, #0D4A25)" }}>
            <div className="w-[5vw] h-[5vw] rounded-full flex items-center justify-center shrink-0 font-display font-extrabold text-[2.2vw]" style={{ background: "rgba(255,255,255,0.15)", color: "#7EEAA8" }}>
              3
            </div>
            <div>
              <div className="font-display font-bold text-[2vw] mb-[0.8vh]" style={{ color: "#F0EAD8" }}>Direct IRS Refund Check</div>
              <div className="text-[1.6vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.75)" }}>Cash in hand today — immediate liquidity to reinvest in your business</div>
            </div>
          </div>
        </div>

        <div className="mt-[2.5vh] p-[2vh_2.5vw] rounded-[1vw] text-center" style={{ background: "#0D1F17" }}>
          <span className="font-display font-bold text-[1.6vw]" style={{ color: "#F0EAD8" }}>Why wait? Amend your returns and unlock these benefits now.</span>
        </div>
      </div>
    </div>
  );
}
