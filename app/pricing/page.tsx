const TIERS = [
  {
    name: "Free",
    price: "$0",
    subtitle: "Try 3 days (6 posts total)",
    features: [
      "3 days of posts",
      "2 posts per day (6 total)",
      "Captions + images",
      "No credit card",
    ],
    buttonText: "Start free",
    href: "/#",
  },
  {
    name: "Lite",
    price: "$9.99",
    subtitle: "Real-person images (watermark)",
    features: [
      "Upload a person photo",
      "AI scenes + outfit/background",
      "Watermark on exports",
      "Limited generations",
    ],
    buttonText: "Get Lite",
    href: "PASTE_STRIPE_LINK_HERE_LITE",
  },
  {
    name: "Growth",
    price: "$29.99",
    subtitle: "2–3 posts/day for 7 days",
    features: [
      "14–21 posts per week",
      "Weekly goals + events",
      "Brand learning",
      "Unlimited edits/regenerations",
    ],
    buttonText: "Upgrade to Growth",
    href: "PASTE_STRIPE_LINK_HERE_GROWTH",
  },
  {
    name: "Pro",
    price: "$49.99",
    subtitle: "Ideas + posts + video ad scripts",
    features: [
      "Everything in Growth",
      "Weekly business ideas",
      "AI video ad scripts + concepts",
      "Advanced brand learning",
    ],
    buttonText: "Go Pro",
    href: "PASTE_STRIPE_LINK_HERE_PRO",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Pricing</h1>
        <p className="mt-4 text-lg text-gray-600">
          Pick a plan. Upgrade anytime.
        </p>

        <div className="mt-8">
          <a href="/" className="text-sm font-semibold text-green-600 hover:underline">
            ← Back to home
          </a>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((t) => (
          <div key={t.name} className="rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="text-sm font-semibold text-gray-500">{t.name}</div>
            <div className="mt-2 text-3xl font-bold">{t.price}</div>
            <div className="mt-2 text-sm text-gray-600">{t.subtitle}</div>

            <ul className="mt-6 space-y-2 text-sm text-gray-700">
              {t.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <a
              href={t.href}
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-green-500 px-4 py-3 font-semibold text-white hover:bg-green-600"
            >
              {t.buttonText}
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}
