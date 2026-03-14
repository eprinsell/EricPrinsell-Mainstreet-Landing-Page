export default function ReasonsToAct() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute top-0 right-0 w-[40vw] h-full" style={{ background: "linear-gradient(225deg, #0D1F17, #1B4332)" }} />

      <div className="relative flex flex-col h-full px-[7vw] py-[6vh]">
        <div className="mb-[4vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>Don't Delay</div>
          <h2 className="font-display text-[4vw] leading-tight font-extrabold tracking-tight" style={{ color: "#0D1F17" }}>
            4 Reasons to Act Now:
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-[2.5vw] flex-1">
          <div className="flex items-start gap-[2vw] p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(27,67,50,0.08)", border: "1.5px solid rgba(27,67,50,0.12)" }}>
            <div className="font-display font-extrabold text-[3.5vw] shrink-0 leading-none mt-[0.5vh]" style={{ color: "rgba(27,67,50,0.2)" }}>01</div>
            <div>
              <div className="font-display font-bold text-[1.9vw] mb-[1.5vh]" style={{ color: "#1B4332" }}>Extension ≠ Payment Extension</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "#4A5568" }}>Tax liability is due regardless. R&D credits must be calculated before the deadline to reduce what you owe.</div>
            </div>
          </div>

          <div className="flex items-start gap-[2vw] p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(27,67,50,0.08)", border: "1.5px solid rgba(27,67,50,0.12)" }}>
            <div className="font-display font-extrabold text-[3.5vw] shrink-0 leading-none mt-[0.5vh]" style={{ color: "rgba(27,67,50,0.2)" }}>02</div>
            <div>
              <div className="font-display font-bold text-[1.9vw] mb-[1.5vh]" style={{ color: "#1B4332" }}>Quarterly Payment Refunds</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "#4A5568" }}>Made quarterly payments without factoring R&D credits? You've likely overpaid. Recover that cash immediately.</div>
            </div>
          </div>

          <div className="flex items-start gap-[2vw] p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "rgba(27,67,50,0.08)", border: "1.5px solid rgba(27,67,50,0.12)" }}>
            <div className="font-display font-extrabold text-[3.5vw] shrink-0 leading-none mt-[0.5vh]" style={{ color: "rgba(27,67,50,0.2)" }}>03</div>
            <div>
              <div className="font-display font-bold text-[1.9vw] mb-[1.5vh]" style={{ color: "#1B4332" }}>Cash Flow Arbitrage</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "#4A5568" }}>Some underpay and accept penalties. R&D credits eliminate this trade-off entirely — no penalty needed.</div>
            </div>
          </div>

          <div className="flex items-start gap-[2vw] p-[3vh_2.5vw] rounded-[1.5vw]" style={{ background: "linear-gradient(135deg, #1B4332, #0D3D20)" }}>
            <div className="font-display font-extrabold text-[3.5vw] shrink-0 leading-none mt-[0.5vh]" style={{ color: "rgba(255,255,255,0.15)" }}>04</div>
            <div>
              <div className="font-display font-bold text-[1.9vw] mb-[1.5vh]" style={{ color: "#F0EAD8" }}>Cost of Waiting</div>
              <div className="text-[1.5vw] leading-relaxed" style={{ color: "rgba(240,234,216,0.75)" }}>Every day means overpaid taxes with the IRS or penalties accumulating that credits would eliminate.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
