export default function Testimonials() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute top-0 left-0 right-0 h-[0.5vh]" style={{ background: "linear-gradient(90deg, #1B4332, #3DB87A, #1B4332)" }} />

      <div className="flex flex-col h-full px-[6vw] py-[5.5vh]">
        <div className="mb-[3.5vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1.2vh]" style={{ color: "#3DB87A" }}>
            Social Proof
          </div>
          <h2 className="font-display text-[3.8vw] leading-tight font-extrabold tracking-tight" style={{ color: "#0D1F17" }}>
            Hear From Our Clients
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-[2vw] flex-1">
          <div className="flex flex-col p-[3vh_2vw] rounded-[1.5vw]" style={{ background: "white", border: "1.5px solid rgba(27,67,50,0.1)", boxShadow: "0 4px 24px rgba(27,67,50,0.06)" }}>
            <div className="font-display font-extrabold text-[4vw] leading-none mb-[2vh]" style={{ color: "#3DB87A", opacity: 0.3 }}>"</div>
            <p className="text-[1.45vw] leading-relaxed flex-1 mb-[3vh]" style={{ color: "#374151", fontStyle: "italic" }}>
              MainStreet helped us discover credits we didn't know we qualified for. We received a meaningful credit payment mid-year that extended our runway.
            </p>
            <div style={{ borderTop: "1.5px solid rgba(27,67,50,0.1)", paddingTop: "2vh" }}>
              <div className="font-bold text-[1.4vw] mb-[0.4vh]" style={{ color: "#0D1F17" }}>Logan Burchett &amp; Steven Plappert</div>
              <div className="text-[1.25vw] mb-[1.5vh]" style={{ color: "#6B7280" }}>Co-Founders, Forecastr</div>
              <div className="font-bold text-[1.4vw]" style={{ color: "#1B4332" }}>Runway extended</div>
              <div className="text-[1.2vw]" style={{ color: "#6B7280" }}>Credits received mid-year</div>
            </div>
          </div>

          <div className="flex flex-col p-[3vh_2vw] rounded-[1.5vw]" style={{ background: "white", border: "1.5px solid rgba(27,67,50,0.1)", boxShadow: "0 4px 24px rgba(27,67,50,0.06)" }}>
            <div className="font-display font-extrabold text-[4vw] leading-none mb-[2vh]" style={{ color: "#3DB87A", opacity: 0.3 }}>"</div>
            <p className="text-[1.45vw] leading-relaxed flex-1 mb-[3vh]" style={{ color: "#374151", fontStyle: "italic" }}>
              MainStreet is an incredible find — it has landed my clients $1.24 million in tax savings. The R&D tax credit provided significant, tangible value to the bottom line.
            </p>
            <div style={{ borderTop: "1.5px solid rgba(27,67,50,0.1)", paddingTop: "2vh" }}>
              <div className="font-bold text-[1.4vw] mb-[0.4vh]" style={{ color: "#0D1F17" }}>Lee Sweatt</div>
              <div className="text-[1.25vw] mb-[1.5vh]" style={{ color: "#6B7280" }}>CEO, EquityAPI — Fractional CFO Firm</div>
              <div className="font-bold text-[1.4vw]" style={{ color: "#1B4332" }}>$1.24M saved</div>
              <div className="text-[1.2vw]" style={{ color: "#6B7280" }}>Across 3 portfolio companies</div>
            </div>
          </div>

          <div className="flex flex-col p-[3vh_2vw] rounded-[1.5vw]" style={{ background: "white", border: "1.5px solid rgba(27,67,50,0.1)", boxShadow: "0 4px 24px rgba(27,67,50,0.06)" }}>
            <div className="font-display font-extrabold text-[4vw] leading-none mb-[2vh]" style={{ color: "#3DB87A", opacity: 0.3 }}>"</div>
            <p className="text-[1.45vw] leading-relaxed flex-1 mb-[3vh]" style={{ color: "#374151", fontStyle: "italic" }}>
              I wish we'd had MainStreet at Twitter in the early days. I've met thousands of founders — it's shocking how few are claiming these credits.
            </p>
            <div style={{ borderTop: "1.5px solid rgba(27,67,50,0.1)", paddingTop: "2vh" }}>
              <div className="font-bold text-[1.4vw] mb-[0.4vh]" style={{ color: "#0D1F17" }}>Josh Buckley</div>
              <div className="text-[1.25vw] mb-[1.5vh]" style={{ color: "#6B7280" }}>CEO, Product Hunt</div>
              <div className="font-bold text-[1.4vw]" style={{ color: "#1B4332" }}>$200M+ saved</div>
              <div className="text-[1.2vw]" style={{ color: "#6B7280" }}>For businesses since 2018</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
