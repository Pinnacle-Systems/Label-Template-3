import Link from "next/link";
import { ArrowLeft, Tag } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32 bg-cream bg-studio-grid">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-yellow border-[3px] border-navy shadow-studio flex items-center justify-center -rotate-6">
          <Tag className="w-10 h-10 text-navy" />
        </div>
        <h1 className="font-display font-bold text-6xl sm:text-7xl text-navy">
          404
        </h1>
        <p className="font-display font-bold text-2xl sm:text-3xl text-orange">
          Oops — this label fell off the rack.
        </p>
        <p className="text-navy/75 text-base sm:text-lg">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-electric text-white font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio hover:bg-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>
      </div>
    </section>
  );
}
