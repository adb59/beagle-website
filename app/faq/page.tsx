import { faqs } from "@/lib/constants"

export const metadata = {
  title: "FAQ | Beagle AI Solutions",
  description:
    "Common questions about Beagle AI Solutions, implementation, security, pricing approach, and timelines.",
}

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white pt-28 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-neutral-400 mb-10">
          Quick answers to the questions we hear most often.
        </p>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <section
              key={faq.question}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <h2 className="text-lg font-semibold mb-2">{faq.question}</h2>
              <p className="text-neutral-300 leading-relaxed">{faq.answer}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
