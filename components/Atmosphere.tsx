export function Atmosphere() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="floating-orb top-[-20%] left-[-30%]" />
      <div className="floating-orb bottom-[-25%] right-[-15%]" />
      <div className="blur-beam" />
      <div className="blur-beam" />
    </div>
  );
}
