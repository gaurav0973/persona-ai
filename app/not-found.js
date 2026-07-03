import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <span className="text-5xl mb-4">☕</span>
      <h1 className="text-2xl font-bold mb-2">Persona not found</h1>
      <p className="text-chai-muted text-sm mb-6">
        Ye persona abhi menu me nahi h ji 😌
      </p>
      <Link href="/" className="chai-btn-primary px-5 py-2.5 text-sm">
        Back to home
      </Link>
    </main>
  );
}
