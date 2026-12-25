import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TetrisGame } from "@/components/playground/TetrisGame";
import { SITE_URL } from "@/data/profile";

export const metadata: Metadata = {
  title: "Play Tetris",
  description:
    "Interactive Tetris playground with selectable speed, landing guide, rising rows, and pentomino mode.",
  alternates: {
    canonical: `${SITE_URL}/play`,
  },
};

export default function PlayPage() {
  return (
    <div className="min-h-dvh bg-[var(--bg-paper)]">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Link
            href="/"
            className="saas-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-6">
            <h1 className="font-display text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
              Play Tetris
            </h1>
            <p className="mt-2 text-base text-[var(--ink-secondary)]">
              Moved here from the homepage desk console so the portfolio stays fast.
            </p>
          </div>

          <div className="mt-8">
            <TetrisGame />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
