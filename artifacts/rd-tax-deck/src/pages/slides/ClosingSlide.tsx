const base = import.meta.env.BASE_URL;

export default function ClosingSlide() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#0D1F17" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(61,184,122,0.15) 0%, transparent 60%)" }} />
      <div className="absolute top-0 left-0 right-0 h-[0.5vh]" style={{ background: "linear-gradient(90deg, #1B4332, #3DB87A, #1B4332)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-[0.5vh]" style={{ background: "linear-gradient(90deg, #1B4332, #3DB87A, #1B4332)" }} />

      <div className="relative flex flex-col items-center justify-center h-full text-center px-[12vw]">
        <img src={`${base}m-logo.png`} crossOrigin="anonymous" alt="MainStreet" style={{ height: "7vh", mixBlendMode: "luminosity", filter: "brightness(3)", marginBottom: "4vh" }} />

        <div className="text-[1.3vw] font-semibold tracking-[0.2em] uppercase mb-[2vh]" style={{ color: "#3DB87A" }}>
          No Commitment Required
        </div>

        <h2 className="font-display font-extrabold leading-tight tracking-tight mb-[3vh]" style={{ fontSize: "5.5vw", color: "#F0EAD8" }}>
          Ready to Claim
          <br />
          <span style={{ background: "linear-gradient(90deg, #3DB87A, #7EEAA8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Your Cash?
          </span>
        </h2>

        <p className="text-[1.8vw] leading-relaxed mb-[5vh] max-w-[50vw]" style={{ color: "rgba(240,234,216,0.6)" }}>
          Fill out our 2-minute eligibility survey and we'll get back to you within 24 hours.
        </p>

        <div className="flex items-center gap-[3vw]">
          <div className="px-[3vw] py-[1.8vh] rounded-[2vw] font-display font-bold text-[1.8vw]" style={{ background: "linear-gradient(135deg, #3DB87A, #1B7A4B)", color: "#F0EAD8" }}>
            See How Much You Could Save →
          </div>
        </div>

        <div className="mt-[5vh] flex items-center gap-[3vw]">
          <div className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.35)" }}>mainstreet.com</div>
          <div style={{ color: "rgba(240,234,216,0.2)", fontSize: "1.4vw" }}>•</div>
          <div className="text-[1.4vw]" style={{ color: "rgba(240,234,216,0.35)" }}>eric.prinsell@bench.co</div>
        </div>
      </div>
    </div>
  );
}
