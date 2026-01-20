import Image from "next/image";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 font-sans text-zinc-50">
      <main className="flex flex-col items-center justify-center gap-8 p-10 text-center">
        <h1 className="text-6xl font-bold tracking-tighter text-red-600 sm:text-8xl">
          NASFLIX
        </h1>
        <p className="max-w-lg text-xl text-zinc-400">
          Unlimited movies, TV shows, and more. Watch anywhere. Cancel anytime.
        </p>
        <div className="flex gap-4">
          <a href="/login"  className="rounded bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
            Sign In
          </a>
          <button className="rounded border border-zinc-700 bg-transparent px-6 py-3 font-semibold text-white hover:bg-zinc-900">
            Learn More
          </button>
        </div>
      </main>
    </div>
  );
}