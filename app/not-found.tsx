import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import CategoryCards from "@/components/CategoryCards";
import { categoryOrder } from "@/lib/finder";
import lostImage from "@/public/images/not-found-lost.webp";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Cartoon Characters" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container-page py-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-accent">404</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">This page could not be found</h1>
          <p className="mt-3 max-w-xl text-muted">
            The link may be broken or the page may have moved. Try the Character Finder, or pick a category below.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/" className="btn btn-primary">Go to the homepage</Link>
            <Link href="/faq" className="btn btn-secondary">Read the FAQ</Link>
          </div>
        </div>
        <Image
          src={lostImage}
          alt="Original cartoon fox looking confused at a fork in the road, holding a map"
          priority
          sizes="(min-width: 768px) 540px, 100vw"
          className="h-auto w-full max-w-md rounded-[var(--radius-card)] border border-stone"
        />
      </div>
      <h2 className="mt-14 text-xl font-bold">Browse by category</h2>
      <div className="mt-4">
        <CategoryCards slugs={categoryOrder} />
      </div>
    </div>
  );
}
