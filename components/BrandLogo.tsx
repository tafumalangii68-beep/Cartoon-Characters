import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import logo from "@/public/images/logo.png";

/** Outlined "CC + mascot + name" logo pill shared by the header and footer. */
export default function BrandLogo({ size = "md", priority = false }: { size?: "md" | "lg"; priority?: boolean }) {
  const lg = size === "lg";
  return (
    <Link
      href="/"
      className={`group inline-flex max-w-full shrink-0 items-center gap-1.5 rounded-2xl border-[2.5px] border-accent-solid bg-paper shadow-[0_3px_0_0_var(--accent-solid)] transition-transform hover:-translate-y-0.5 ${lg ? "py-1.5 pl-1.5 pr-4" : "py-1 pl-1 pr-3"}`}
    >
      <span className={`grid shrink-0 place-items-center rounded-xl bg-accent-solid font-display font-bold text-white ${lg ? "h-10 w-10 text-sm" : "h-8 w-8 text-xs"}`}>
        CC
      </span>
      <Image
        src={logo}
        alt=""
        width={lg ? 48 : 36}
        height={lg ? 48 : 36}
        priority={priority}
        className={`shrink-0 rounded-full border-2 border-accent-solid bg-paper ${lg ? "-my-3 h-12 w-12" : "-my-2 h-9 w-9"}`}
      />
      <span className={`whitespace-nowrap font-display font-semibold tracking-tight text-ink ${lg ? "text-xl" : "text-base sm:text-[1.05rem]"}`}>
        {siteConfig.name}
      </span>
    </Link>
  );
}
