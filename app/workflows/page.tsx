import Link from "next/link"

export const metadata = {
  title: "Open Workflows | Beagle AI Solutions",
  description:
    "Open-source n8n workflow resources and references published by Beagle AI Solutions.",
}

export default function WorkflowsPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white pt-28 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Open n8n Workflows</h1>
        <p className="text-neutral-300 mb-6 leading-relaxed">
          We are organizing workflow templates for public release. For now, you can
          follow our repositories here:
        </p>
        <Link
          href="https://github.com/Beagle-AI-automation"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-lg bg-brand-blue px-4 py-2 text-white font-medium hover:bg-brand-blue/90 transition-colors"
        >
          View GitHub Organization
        </Link>
      </div>
    </main>
  )
}
