import Link from "next/link";

export function Logo({ size = "md" }) {
  const textSize = size === "lg" ? "text-2xl" : "text-lg";

  return (
    <Link href="/" className="flex items-center gap-2 group">
      <span className="text-xl leading-none" aria-hidden="true">
        ☕
      </span>
      <span className={`${textSize} font-bold tracking-tight`}>
        <span className="text-white group-hover:text-white/90 transition-colors">
          Persona
        </span>
        <span className="text-chai-orange">Ai</span>
      </span>
    </Link>
  );
}

export default function Navbar({ showGetStarted = true }) {
  return (
    <header className="w-full border-b border-chai-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-4">
          {showGetStarted && (
            <Link
              href="/#personas"
              className="chai-btn-primary px-4 py-2 text-sm hidden sm:inline-block"
            >
              Get Started
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
