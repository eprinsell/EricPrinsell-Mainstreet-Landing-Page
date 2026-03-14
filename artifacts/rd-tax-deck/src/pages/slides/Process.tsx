export default function Process() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#F0EAD8" }}>
      <div className="absolute top-0 left-0 right-0 h-[0.5vh]" style={{ background: "linear-gradient(90deg, #1B4332, #3DB87A, #1B4332)" }} />

      <div className="flex flex-col h-full px-[7vw] py-[5.5vh]">
        <div className="mb-[3.5vh]">
          <div className="text-[1.3vw] font-semibold tracking-[0.18em] uppercase mb-[1vh]" style={{ color: "#3DB87A" }}>How It Works</div>
          <h2 className="font-display text-[3.8vw] leading-tight font-extrabold tracking-tight" style={{ color: "#0D1F17" }}>Our R&D Tax Credit Process</h2>
          <p className="text-[1.5vw] mt-[0.8vh]" style={{ color: "#6B7280" }}>From signup to savings — in partnership with your CPA.</p>
        </div>

        <div className="grid grid-cols-4 gap-[2vw] flex-1">
          <div className="flex flex-col p-[2.5vh_2vw] rounded-[1.5vw] relative" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="font-display font-extrabold text-[3.5vw] mb-[0.5vh]" style={{ color: "rgba(61,184,122,0.25)" }}>1</div>
            <div className="text-[2.2vw] mb-[1.5vh]">📋</div>
            <div className="font-display font-bold text-[1.7vw] mb-[1.5vh]" style={{ color: "#F0EAD8" }}>Create Account</div>
            <div className="text-[1.35vw] leading-relaxed flex-1" style={{ color: "rgba(240,234,216,0.65)" }}>Free signup + quick survey about your business</div>
            <div className="mt-[2vh] text-[1.25vw]" style={{ color: "#7EEAA8" }}>Takes 5 minutes. No credit card required.</div>
          </div>

          <div className="flex flex-col p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="font-display font-extrabold text-[3.5vw] mb-[0.5vh]" style={{ color: "rgba(61,184,122,0.25)" }}>2</div>
            <div className="text-[2.2vw] mb-[1.5vh]">🔗</div>
            <div className="font-display font-bold text-[1.7vw] mb-[1.5vh]" style={{ color: "#F0EAD8" }}>Connect &amp; Upload</div>
            <div className="text-[1.35vw] leading-relaxed flex-1" style={{ color: "rgba(240,234,216,0.65)" }}>Link payroll + upload your tax documents</div>
            <div className="mt-[2vh] text-[1.25vw]" style={{ color: "#7EEAA8" }}>Gusto, ADP, JustWorks &amp; more.</div>
          </div>

          <div className="flex flex-col p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #1B4332, #0D1F17)" }}>
            <div className="font-display font-extrabold text-[3.5vw] mb-[0.5vh]" style={{ color: "rgba(61,184,122,0.25)" }}>3</div>
            <div className="text-[2.2vw] mb-[1.5vh]">🔬</div>
            <div className="font-display font-bold text-[1.7vw] mb-[1.5vh]" style={{ color: "#F0EAD8" }}>Qualify R&D</div>
            <div className="text-[1.35vw] leading-relaxed flex-1" style={{ color: "rgba(240,234,216,0.65)" }}>We auto-identify your eligible R&D activities</div>
            <div className="mt-[2vh] text-[1.25vw]" style={{ color: "#7EEAA8" }}>CPAs &amp; engineers review every activity.</div>
          </div>

          <div className="flex flex-col p-[2.5vh_2vw] rounded-[1.5vw]" style={{ background: "linear-gradient(145deg, #0A3D20, #3DB87A)" }}>
            <div className="font-display font-extrabold text-[3.5vw] mb-[0.5vh]" style={{ color: "rgba(255,255,255,0.2)" }}>4</div>
            <div className="text-[2.2vw] mb-[1.5vh]">💰</div>
            <div className="font-display font-bold text-[1.7vw] mb-[1.5vh]" style={{ color: "#0D1F17" }}>CPA Reviews &amp; You Claim</div>
            <div className="text-[1.35vw] leading-relaxed flex-1" style={{ color: "rgba(13,31,23,0.75)" }}>IRS-ready forms go to your CPA — cash hits your account</div>
            <div className="mt-[2vh] text-[1.25vw] font-semibold" style={{ color: "#0D1F17" }}>2–6 weeks start to finish</div>
          </div>
        </div>

        <div className="mt-[2.5vh] p-[2vh_2.5vw] rounded-[1vw] flex items-center gap-[4vw]" style={{ background: "rgba(27,67,50,0.08)", border: "1px solid rgba(27,67,50,0.12)" }}>
          <span className="text-[1.4vw] font-semibold" style={{ color: "#1B4332" }}>Success-based fee — we only get paid when you do.</span>
          <span style={{ color: "#D1D5DB" }}>|</span>
          <span className="text-[1.4vw]" style={{ color: "#6B7280" }}>Fee spread over 12 months</span>
          <span style={{ color: "#D1D5DB" }}>|</span>
          <span className="text-[1.4vw]" style={{ color: "#6B7280" }}>No hidden fees</span>
          <span style={{ color: "#D1D5DB" }}>|</span>
          <span className="text-[1.4vw]" style={{ color: "#6B7280" }}>Fee scales down as you grow</span>
        </div>
      </div>
    </div>
  );
}
