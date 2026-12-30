import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import lostBlob from "@/public/images/404-blob.webp";
import CategoryCards from "@/components/CategoryCards";
import HeaderSearch from "@/components/HeaderSearch";
import { categoryOrder } from "@/lib/finder";
import { FINDER_PATH } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Cartoon Characters" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container-page py-14">
      <div className="grid grid-cols-1 items-center gap-8 rounded-[2rem] bg-[#f4e8cc] p-5 text-[#2a2622] sm:p-10 md:grid-cols-2 dark:bg-[#2a2318] dark:text-ink">
        <div className="min-w-0">
          <p className="font-display text-6xl font-bold text-accent">404</p>
          <h1 className="mt-2 text-3xl sm:text-4xl">This reel came off its spool</h1>
          <p className="mt-3 max-w-md text-muted">
            The page you were looking for could not be found. The link may be broken or the page may have moved.
          </p>
          <HeaderSearch size="lg" className="mt-6 max-w-md" />
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/" className="btn btn-primary">Go to the homepage</Link>
            <Link href={FINDER_PATH} className="btn btn-secondary">Character Finder</Link>
            <Link href="/faq" className="btn btn-secondary">Help center</Link>
          </div>
        </div>
        <Image
          src={lostBlob}
          alt="Our blue blob mascot looking puzzled at a tangled, unspooled film reel"
          priority
          sizes="(min-width: 768px) 496px, 100vw"
          className="h-auto w-full rounded-[1.75rem] border-[3px] border-[#2a2622] shadow-[0_5px_0_0_#2a2622]"
        />
      </div>
      <h2 className="mt-14 text-2xl">Browse by category</h2>
      <div className="mt-4">
        <CategoryCards slugs={categoryOrder} compact />
      </div>
    </div>
  );
}
