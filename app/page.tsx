import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          AI that runs your social media for you
        </h1>

        <p className="mt-6 text-xl text-gray-600">
          Wovi creates posts, images, and weekly content plans for your business — automatically.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <Link
            href="/pricing"
            className="rounded-lg bg-green-500 px-6 py-3 text-white font-semibold hover:bg-green-600"
          >
            Get started free
          </Link>

          <Link
            href="/pricing"
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-50"
          >
            View pricing
          </Link>
        </div>
      </header>

      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-3 text-center">
          <div>
            <h3 className="text-xl font-semibold">Set your weekly goals</h3>
            <p className="mt-2 text-gray-600">
              Tell Wovi what you’re promoting, events coming up, or what matters this week.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">AI creates your content</h3>
            <p className="mt-2 text-gray-600">
              Captions, images, and ideas — done in minutes.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Post consistently</h3>
            <p className="mt-2 text-gray-600">
              No burnout. No guessing. Just consistent social media.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Wovi. All rights reserved.
      </footer>
    </main>
  );
}
