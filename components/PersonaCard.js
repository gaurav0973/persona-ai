import Link from "next/link";

export default function PersonaCard({ persona }) {
  return (
    <Link
      href={`/chat/${persona.id}`}
      className="group chai-card p-6 flex flex-col gap-4 hover:border-chai-orange/40 transition-all duration-200 hover:shadow-[0_0_30px_rgba(255,145,77,0.08)]"
    >
      <div
        className={`w-12 h-12 rounded-lg bg-linear-to-br ${persona.accent} border border-chai-border flex items-center justify-center text-2xl`}
      >
          <span>{persona.emoji}</span>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-white group-hover:text-chai-orange transition-colors">
          {persona.name}
        </h3>
        <p className="text-chai-orange text-sm mt-0.5">{persona.tagline}</p>
        <p className="text-chai-muted text-sm mt-3 leading-relaxed">
          {persona.description}
        </p>
      </div>

      <div className="flex items-center gap-2 text-sm font-medium text-chai-orange">
        <span>Start chatting</span>
        <span
          className="group-hover:translate-x-1 transition-transform"
          aria-hidden="true"
        >
          →
        </span>
      </div>
    </Link>
  );
}
