import Link from "next/link";
import { homePageJsonLd } from "@/lib/schema";

const features = [
  {
    title: "AI Background Removal",
    description:
      "Remove backgrounds from any image in one click. Our AI detects subjects with precision, saving you hours of manual editing.",
  },
  {
    title: "Smart Resize for Every Platform",
    description:
      "Instantly resize images for Instagram, Twitter, LinkedIn, Facebook, and more. No more guessing dimensions.",
  },
  {
    title: "Batch Edit Hundreds of Images",
    description:
      "Apply edits to hundreds of images at once. Resize, crop, add watermarks, and export — all in a single workflow.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["10 images/month", "Basic editing tools", "720p export"],
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    features: [
      "Unlimited images",
      "AI background removal",
      "4K export",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "/month",
    features: [
      "Everything in Pro",
      "5 team seats",
      "Brand kit",
      "Shared asset library",
    ],
  },
];

export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageJsonLd()) }}
      />

      {/* Hero */}
      <section className="py-20 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-gray-900">
            Edit Images Faster With AI
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            The AI-powered image editor built for social media managers. Resize,
            remove backgrounds, and create variants in seconds.
          </p>
          <div className="mt-10">
            <Link
              href="#"
              className="inline-block rounded-lg bg-purple-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Everything you need to edit at scale
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="bg-white rounded-xl p-8 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Simple, transparent pricing
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-8 ${
                  plan.highlighted
                    ? "bg-purple-600 text-white ring-2 ring-purple-600"
                    : "bg-white ring-1 ring-gray-200"
                }`}
              >
                <h3
                  className={`text-lg font-semibold ${
                    plan.highlighted ? "text-white" : "text-gray-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-purple-200" : "text-gray-500"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`text-sm ${
                        plan.highlighted ? "text-purple-100" : "text-gray-600"
                      }`}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-8 w-full rounded-lg py-2.5 text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-white text-purple-600 hover:bg-purple-50"
                      : "bg-purple-600 text-white hover:bg-purple-500"
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
