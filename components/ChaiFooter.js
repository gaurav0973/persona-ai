import Link from "next/link";

export default function ChaiFooter() {
  return (
    <footer className="mt-auto py-10 flex flex-col items-center gap-3">
      <div className="flex items-center gap-2 text-chai-muted text-sm">
        <span>Brought to you by</span>
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <span
            className="inline-flex items-center justify-center w-6 h-6 rounded bg-chai-orange/20 text-chai-orange text-xs"
            aria-hidden="true"
          >
            {"X"}
          </span>
          <Link href="https://x.com/gauravkmaurya09" target="_blank">
            @gauravkmaurya09
          </Link>
        </span>
      </div>
    </footer>
  );
}
