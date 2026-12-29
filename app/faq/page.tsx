import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Drone Show FAQ for Cities and Event Planners",
  description:
    "Answers for cities and event planners on drone show cost, drone counts, FAA rules, insurance, weather, site needs and booking for July 4th and other holidays.",
  alternates: {
    canonical: "https://www.patriotdroneshows.com/faq",
  },
};

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-white underline underline-offset-4 hover:text-gray-300 transition">
      {children}
    </Link>
  );
}

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "How much does a drone show cost?",
    a: "Shows start at $15,000. The final price depends on drone count, custom animation, show length, travel and site needs. Send us your city, date and crowd size, and we will reply with a recommended drone count and a price range.",
  },
  {
    q: "How many drones do we need?",
    a: (
      <>
        Our standard options are 150, 200 and 400 drones. Smaller venues with close viewing often suit 150. Mid-size city events often suit 200.{" "}
        <TextLink href="/patriotic-drone-light-shows#planner-guide">July 4th headline shows</TextLink>{" "}
        with large crowds are a better fit for 400.
      </>
    ),
  },
  {
    q: "How long is a show?",
    a: "Most patriotic shows run 8 to 15 minutes and can be set to music.",
  },
  {
    q: "Can a drone show replace fireworks?",
    a: "Yes. An LED drone show has no explosions, smoke or falling debris, which helps where fire risk or noise is a concern. It is a different experience from fireworks: quieter, and built around pictures, words and storytelling.",
  },
  {
    q: "What can you show in the sky?",
    a: "Flags, eagles, stars, dates, your city's name, sponsor logos and custom scenes for your community.",
  },
  {
    q: "Are your shows FAA compliant and insured?",
    a: "We operate under FAA Part 107 and carry insurance. We can provide the documents your city or venue requires.",
  },
  {
    q: "What space do you need?",
    a: "We need an approved launch and landing area, a clear flight area and separation from the crowd. The exact footprint depends on drone count and the site, so a map of your park or venue is the best place to start.",
  },
  {
    q: "What happens if the weather is bad?",
    a: "Wind, rain or low cloud can delay or stop a show. We agree on the decision process and backup date options with you before the event.",
  },
  {
    q: "Which dates are open for July 2027?",
    a: "We are now booking Friday, July 2 and Saturday, July 3, 2027. Both nights are a great way to open the holiday weekend. For any other date, send us a request and we will confirm availability.",
  },
  {
    q: "How far ahead should a city book?",
    a: "As early as you can, especially for July 4th. Many cities choose a vendor months ahead, and airspace approval can add time.",
  },
  {
    q: "Where do you fly?",
    a: (
      <>
        We serve events nationwide, with a focus on{" "}
        <TextLink href="/arizona-drone-light-shows">Arizona</TextLink>,{" "}
        <TextLink href="/california-drone-light-shows">California</TextLink>,{" "}
        <TextLink href="/colorado-drone-light-shows">Colorado</TextLink>,{" "}
        <TextLink href="/nevada-drone-light-shows">Nevada</TextLink> and{" "}
        <TextLink href="/utah-drone-light-shows">Utah</TextLink>.
      </>
    ),
  },
];

export default function FAQPage() {
  return (
    <div className="bg-black text-white">
      <section className="pt-12 sm:pt-24 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-orbitron text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Drone Show FAQ for Cities and Event Planners
          </h1>
          <p className="text-lg text-gray-300 mt-6 max-w-3xl mx-auto leading-relaxed">
            Straight answers on cost, safety, site needs and scheduling for July 4th, Memorial Day, Veterans Day and community events.
          </p>
        </div>
      </section>

      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {FAQS.map((f) => (
            <div
              key={f.q}
              className="p-6 sm:p-8 bg-gray-900 rounded-3xl border border-gray-800 shadow-lg"
            >
              <h2 className="font-orbitron text-xl font-bold mb-3">{f.q}</h2>
              <p className="text-gray-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 text-center bg-gradient-to-b from-gray-900 to-black border-t border-white/10">
        <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-6">
          Planning a show for your city?
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-10">
          Tell us your city, date and expected crowd.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-red-500 via-white to-blue-500 text-black font-bold rounded-full hover:opacity-90 transition font-orbitron"
        >
          Request a Quote
        </Link>
      </section>
    </div>
  );
}
