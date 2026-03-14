const base = import.meta.env.BASE_URL;

export default function TitleSlide() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: "#0D1F17" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 75% 50%, rgba(61,184,122,0.16) 0%, transparent 60%)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-[0.5vh]" style={{ background: "linear-gradient(90deg, #3DB87A, #1B4332)" }} />

      <div className="relative flex h-full flex-col justify-between px-[8vw] py-[7vh]">
        <div className="flex items-center justify-between">
          <img src={`${base}m-logo.png`} crossOrigin="anonymous" alt="MainStreet" style={{ height: "6vh", mixBlendMode: "luminosity", filter: "brightness(3)" }} />
          <div className="text-[1.4vw] tracking-[0.2em] uppercase font-display" style={{ color: "#3DB87A" }}>Confidential</div>
        </div>

        <div>
          <h1 className="font-display font-extrabold tracking-tight leading-[0.9] mb-[1.5vh]" style={{ fontSize: "8vw", color: "#F0EAD8" }}>
            YOUR CREDITS.
          </h1>
          <h1 className="font-display font-extrabold tracking-tight leading-[0.9] mb-[4vh]" style={{ fontSize: "8vw", background: "linear-gradient(90deg, #3DB87A, #7EEAA8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            MAXIMIZED.
          </h1>
          <p className="text-[1.8vw] leading-relaxed max-w-[55vw] mb-[5vh]" style={{ color: "rgba(240,234,216,0.6)" }}>
            MainStreet helps technology companies and growing businesses identify, calculate, and claim R&D tax credits in partnership with your CPA.
          </p>
          <div className="flex gap-[3vw]">
            <div className="px-[2vw] py-[1.5vh] rounded-[1vw]" style={{ background: "rgba(61,184,122,0.12)", border: "1px solid rgba(61,184,122,0.25)" }}>
              <div className="font-bold text-[1.4vw] mb-[0.3vh]" style={{ color: "#7EEAA8" }}>Cash flow friendly</div>
              <div className="text-[1.2vw]" style={{ color: "rgba(240,234,216,0.5)" }}>Payment option up to 12 months</div>
            </div>
            <div className="px-[2vw] py-[1.5vh] rounded-[1vw]" style={{ background: "rgba(61,184,122,0.12)", border: "1px solid rgba(61,184,122,0.25)" }}>
              <div className="font-bold text-[1.4vw] mb-[0.3vh]" style={{ color: "#7EEAA8" }}>Fee scales down as you grow</div>
              <div className="text-[1.2vw]" style={{ color: "rgba(240,234,216,0.5)" }}>More MainStreet services = less you pay</div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-[3vw]" style={{ color: "rgba(240,234,216,0.35)", fontSize: "1.4vw" }}>
          <span>mainstreet.com</span>
          <span>•</span>
          <span>Confidential</span>
        </div>
      </div>
    </div>
  );
}
