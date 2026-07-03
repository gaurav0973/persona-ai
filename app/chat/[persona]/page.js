import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ChaiFooter from "@/components/ChaiFooter";
import ChatInterface from "@/components/ChatInterface";
import { getPersona } from "@/lib/persona";

export async function generateMetadata({ params }) {
  const { persona: personaId } = await params;
  const persona = getPersona(personaId);

  if (!persona) {
    return { title: "PersonaAi" };
  }

  return {
    title: `${persona.name}`,
    description: persona.description,
  };
}

export default async function ChatPage({ params }) {
  const { persona: personaId } = await params;
  const persona = getPersona(personaId);
  if (!persona) {
    notFound();
  }

  return (
    <>
      <Navbar showGetStarted={false} />
      <main className="flex-1 flex flex-col px-6 py-8">
        <div className="max-w-3xl mx-auto w-full mb-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{persona.emoji}</span>
            <div>
              <h1 className="text-lg font-semibold">{persona.name}</h1>
              <p className="text-chai-orange text-sm">{persona.tagline}</p>
            </div>
          </div>
        </div>

        <ChatInterface persona={persona} />

        <ChaiFooter />
      </main>
    </>
  );
}
