import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Run your business smarter with <span className="text-blue-600">SaaSly</span>
            </h1>
            <p className="text-gray-600 mb-6">
              A modern solution to manage your team, projects, and workflows in one place.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/blog.webp"
              alt="Dashboard preview"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Everything you need to scale</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-2">🚀 Fast Setup</h3>
              <p className="text-gray-600">Get started in minutes with our intuitive interface.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">🔒 Secure</h3>
              <p className="text-gray-600">We take security seriously with full encryption.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">📈 Analytics</h3>
              <p className="text-gray-600">Track everything from user activity to revenue.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
