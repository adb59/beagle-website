export const metadata = {
  title: "Blog | Beagle AI Solutions",
  description:
    "Engineering updates, implementation notes, and practical guides from the Beagle AI team.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white pt-28 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Beagle Blog</h1>
        <p className="text-neutral-300 leading-relaxed">
          We are preparing the first set of posts. This page will include build notes,
          architecture breakdowns, and lessons learned from real automation deployments.
        </p>
      </div>
    </main>
  )
}
