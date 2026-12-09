import Image from "next/image";

export function BrandMark({ href = "#top", priority = false }: { href?: string; priority?: boolean }) {
  return (
    <a
      href={href}
      aria-label="Kan Powers Property Maintenance Agency home"
      className="flex shrink-0 items-center gap-3"
    >
      <span className="kp-chamfer flex h-11 w-12 items-center justify-center bg-white p-1.5 shadow-sm">
        <Image
          src="/brand/kan-powers-ventures-icon-web.png"
          alt=""
          width={38}
          height={30}
          priority={priority}
          className="h-7 w-auto object-contain"
        />
      </span>
      <span className="leading-tight">
        <span className="block font-[var(--font-montserrat)] text-base font-extrabold tracking-tight text-white sm:text-lg">
          KAN POWERS
        </span>
        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A017]">
          Property Maintenance Agency
        </span>
      </span>
    </a>
  );
}
