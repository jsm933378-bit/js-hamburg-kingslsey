import Image from "next/image";

export function LocomotiveBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <Image
        src="/images/locomotive-background.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_center] sm:object-[72%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/20 sm:from-black/90 sm:via-black/48 sm:to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/45" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_78%_42%,oklch(0.62_0.19_48/0.18),transparent_62%)]" />
    </div>
  );
}
