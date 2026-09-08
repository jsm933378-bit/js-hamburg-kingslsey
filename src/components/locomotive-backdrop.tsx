export function LocomotiveBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/locomotive-background.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/86 via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35" />
    </div>
  );
}
