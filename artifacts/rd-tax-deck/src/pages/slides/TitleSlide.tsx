const base = import.meta.env.BASE_URL;

export default function TitleSlide() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#0D1F17" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(61,184,122,0.18) 0%, transparent 60%)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-[2vh]" style={{ background: "linear-gradient(90deg, #3DB87A, #1B4332)" }} />

      <div className="relative flex h-full flex-col justify-between px-[8vw] py-[7vh]">
        <div className="flex items-center justify-between">
          <img src={`${base}m-logo.png`} crossOrigin="anonymous" alt="MainStreet" style={{ height: "6vh", mixBlendMode: "luminosity", filter: "brightness(3)" }} />
          <div className="text-[1.4vw] tracking-[0.2em] uppercase font-display" style={{ color: "#3DB87A" }}>
            Confidential
          </div>
        </div>

        <div className="max-w-[65vw]">
          <div className="mb-[2vh] inline-block px-[1.2vw] py-[0.8vh] rounded-full text-[1.3vw] font-semibold tracking-wide uppercase" style={{ background: "rgba(61,184,122,0.15)", color: "#7EEAA8", border: "1px solid rgba(61,184,122,0.3)" }}>
            Federal R&D Tax Credit
          </div>
          <h1 className="font-display text-[6.5vw] leading-[0.92] font-extrabold tracking-tight" style={{ color: "#F0EAD8" }}>
            Secure The R&D
            <br />
            Tax Credits
          </h1>
          <h1 className="font-display text-[6.5vw] leading-[0.92] font-extrabold tracking-tight" style={{ background: "linear-gradient(90deg, #3DB87A, #7EEAA8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            You're Owed.
          </h1>
          <p className="mt-[3vh] text-[2vw] leading-snug max-w-[52vw]" style={{ color: "rgba(240,234,216,0.65)" }}>
            MainStreet helps businesses identify and monetize the federal R&D Tax Credit — a $22B government incentive hiding in plain sight.
          </p>
        </div>

        <div className="flex items-center gap-[4vw]">
          <div style={{ color: "rgba(240,234,216,0.4)", fontSize: "1.4vw" }}>mainstreet.com</div>
          <div style={{ color: "rgba(240,234,216,0.25)", fontSize: "1.4vw" }}>•</div>
          <div style={{ color: "rgba(240,234,216,0.4)", fontSize: "1.4vw" }}>Confidential</div>
          <div style={{ color: "rgba(240,234,216,0.25)", fontSize: "1.4vw" }}>•</div>
          <div style={{ color: "rgba(240,234,216,0.4)", fontSize: "1.4vw" }}>March 2026</div>
        </div>
      </div>
    </div>
  );
}
