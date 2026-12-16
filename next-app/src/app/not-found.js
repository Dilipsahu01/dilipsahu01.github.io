import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-base text-ink flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-surface via-base to-sage opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full text-center flex flex-col items-center">
        <span className="text-xs font-mono uppercase tracking-[0.3em] text-sage mb-4">
          Error 404 // Route Not Found
        </span>

        <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-ink mb-4">
          404
        </h1>

        <p className="text-sm md:text-base text-ink/70 font-mono leading-relaxed mb-10 max-w-md">
          The page you are looking for does not exist or has been moved. You can head back to the portfolio or view my latest resume directly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 bg-sage text-base font-mono text-sm font-semibold rounded-full hover:bg-sage/90 transition-colors"
          >
            ← Back to Home
          </Link>

          <a
            href="/Dilip_Sahu_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-sage/40 text-sage font-mono text-sm rounded-full hover:border-sage hover:bg-sage/10 transition-colors flex items-center gap-2"
          >
            <span>View Resume</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </main>
  );
}
