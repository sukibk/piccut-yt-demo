import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Pricing — Free, Pro & Team Plans",
  description:
    "Start editing images for free. Upgrade to Pro for unlimited AI background removal and 4K export, or Team for collaboration features.",
  alternates: { canonical: `${siteConfig.url}/pricing` },
  openGraph: {
    title: "PicCut Pricing — Free, Pro & Team Plans",
    description:
      "Start editing images for free. Upgrade to Pro for unlimited AI background removal and 4K export.",
    url: `${siteConfig.url}/pricing`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PicCut Pricing — Free, Pro & Team Plans",
    description:
      "Start editing images for free. Upgrade to Pro for unlimited AI background removal and 4K export.",
  },
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For individuals getting started",
    features: [
      "10 images/month",
      "Basic editing tools",
      "720p export",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For professional social media managers",
    features: [
      "Unlimited images",
      "AI background removal",
      "Smart resize for all platforms",
      "4K export",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Team",
    price: "$49",
    period: "/month",
    description: "For teams managing multiple brands",
    features: [
      "Everything in Pro",
      "5 team seats",
      "Brand kit & templates",
      "Shared asset library",
      "Team analytics",
    ],
  },
];

export default function Pricing() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Pricing</h1>
        <p className="mt-4 text-lg text-gray-600">
          Start for free. Upgrade when you need more.
        </p>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-xl p-8 ${
              plan.highlighted
                ? "bg-purple-600 text-white ring-2 ring-purple-600"
                : "bg-white ring-1 ring-gray-200"
            }`}
          >
            <h2
              className={`text-lg font-semibold ${
                plan.highlighted ? "text-white" : "text-gray-900"
              }`}
            >
              {plan.name}
            </h2>
            <p
              className={`mt-1 text-sm ${
                plan.highlighted ? "text-purple-200" : "text-gray-500"
              }`}
            >
              {plan.description}
            </p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span
                className={`text-sm ${
                  plan.highlighted ? "text-purple-200" : "text-gray-500"
                }`}
              >
                {plan.period}
              </span>
            </div>
            <ul className="mt-8 space-y-3">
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
  );
}
