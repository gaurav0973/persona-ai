import Navbar from "@/components/Navbar";
import ChaiFooter from "@/components/ChaiFooter";
import PersonaCard from "@/components/PersonaCard";
import { PERSONAS } from "@/lib/persona";

export default function Home() {
  const personas = Object.values(PERSONAS);

  return (
    <>
      <main className="flex-1 flex flex-col">
        <section className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="animate-fade-in-up max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              <span className="text-white">Persona</span>
              <span className="text-chai-orange">AI</span>
            </h1>
            <p className="text-chai-muted text-base sm:text-lg leading-relaxed max-w-lg mx-auto">
              Chat with AI personas of your favourite Indian Tech Educator. Pick
              a mentor, ask anything: code, career, or chai ☕
            </p>
            <p className="text-chai-muted text-base sm:text-lg leading-relaxed max-w-lg mx-auto font-extrabold ">
            <span className="text-chai-orange">BONUS: </span>You can even ask for video recommetion from there youtube channel as well
            </p>
          </div>
          <div
            id="personas"
            className="w-full max-w-3xl mt-16 grid sm:grid-cols-2 gap-5 animate-fade-in-up-delay-1"
          >
            {personas.map((persona) => (
              <PersonaCard key={persona.id} persona={persona} />
            ))}
          </div>

          <p className="text-chai-muted text-xs mt-10 animate-fade-in-up-delay-2 max-w-md">
            By chatting, you agree this is an AI simulation — not the real
            creator. Responses are generated for learning & fun.
          </p>
        </section>

        <ChaiFooter />
      </main>
    </>
  );
}
