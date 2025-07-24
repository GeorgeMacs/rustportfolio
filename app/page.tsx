"use client";

// UI Layout Refactored to Match Jack's Developer Portfolio Style
import { Github, Mail, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-zinc-950 p-6 flex flex-col justify-between fixed h-full">
        <div>
          {/* Logo Section */}
          <div className="text-center mb-12">
            <div className="text-6xl font-bold text-teal-500">M</div>
            <p className="text-sm text-gray-400">Mac</p>
            <p className="text-xs text-gray-600">Rust Dev & Crypto Expert</p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-4 text-sm">
            <Link href="#" className="hover:text-teal-400 block">About</Link>
            <Link href="#projects" className="hover:text-teal-400 block">Projects</Link>
            <Link href="#blog" className="hover:text-teal-400 block">Blog</Link>
            <Link href="#resume" className="hover:text-teal-400 block">Resume</Link>
            <Link href="#contact" className="hover:text-teal-400 block">Contact</Link>
          </nav>

          {/* Social Icons */}
          <div className="flex gap-4 mt-10">
            <Link href="mailto:macalexgeorge@gmail.com"><Mail className="hover:text-teal-400" /></Link>
            <Link href="https://github.com/GeorgeMacs" target="_blank"><Github className="hover:text-teal-400" /></Link>
            <Link href="https://linkedin.com/in/georgemacalex" target="_blank"><Linkedin className="hover:text-teal-400" /></Link>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-600">Built with ❤️ by Mac</p>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 flex-1 p-12">
        {/* Hero Section */}
        <section className="mb-20">
          <h1 className="text-6xl font-bold">Hi, I'm <span className="text-teal-500">Mac</span>,</h1>
          <h2 className="text-4xl font-semibold mt-4">Rust Developer & Web3 Enthusiast</h2>
          <p className="text-gray-400 mt-4 max-w-xl">
            I build performant blockchain apps and break down crypto trends.
            Rustacean by trade, web3 by passion.
          </p>
          <a href="#contact" className="inline-block mt-8 border border-teal-500 text-teal-500 px-6 py-2 rounded hover:bg-teal-500 hover:text-black transition">Contact me!</a>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-20">
          <h2 className="text-3xl font-semibold mb-6">🔧 Rust Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "My FirstRustProject",
                desc: "Simple CLI exploration with Rust.",
                url: "https://github.com/GeorgeMacs/myfirstrustproject",
              },
              {
                title: "Chainlink-Project",
                desc: "Chainlink integration and smart contracts.",
                url: "https://github.com/GeorgeMacs/Chainlink-Project",
              },
              {
                title: "Guessing Game",
                desc: "Classic CLI game in Rust.",
                url: "https://github.com/GeorgeMacs/RustProject1-Guessing-Game",
              },
              {
                title: "GIF Portal",
                desc: "A portal to upload/share GIFs. Rust x Solana inspired.",
                url: "https://github.com/GeorgeMacs/GIFPORTAL",
              },
              {
                title: "Quadratic Solution",
                desc: "Rust-based quadratic equation solver.",
                url: "https://github.com/GeorgeMacs/Quadratic-solution",
              },
            ].map((proj) => (
              <div key={proj.title} className="bg-zinc-900 p-4 rounded shadow hover:shadow-lg">
                <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
                <p className="text-sm text-gray-300 mb-4">{proj.desc}</p>
                <Link href={proj.url} className="text-teal-400 hover:underline" target="_blank">
                  View on GitHub
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="mb-20">
          <h2 className="text-3xl font-semibold mb-6">📝 Blog & Crypto Insights</h2>
          <ul className="list-disc pl-6 space-y-4 text-gray-300">
            <li><a
                href="https://medium.com/@macalexgeorge/how-do-i-create-and-sell-nfts-on-polygon-using-metamask-wallet-1c038c8ffef6"
                > How Rust Powers the Future of Web3</a>
            </li>
            <li>Bitcoin Halving Predictions: 2025 Insights</li>
            <li>Crypto vs CBDCs — What Freedom Really Means</li>
            <li>DeFi Security Essentials for New Developers</li>
            <li>Solana or Ethereum? A Rustacean’s View</li>
          </ul>
          <p className="mt-4 text-sm italic">Coming soon: Full articles + email subscription 🚀</p>
        </section>

        {/* Resume Download */}
        <section id="resume" className="mb-20">
          <h2 className="text-3xl font-semibold mb-6">📄 Resume</h2>
          <a
            href="/GEORGE%20MAC%20web3.pdf"
            target="_blank"
            className="inline-block bg-white text-black font-medium px-4 py-2 rounded shadow hover:opacity-90"
          >
            Download Resume
          </a>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <h2 className="text-3xl font-semibold mb-6">📬 Let's Connect</h2>
          <p className="text-gray-400 mb-4">You can reach me directly at:</p>
          <p className="text-teal-400 font-mono">macalexgeorge@gmail.com</p>
        </section>
      </main>
    </div>
  );
}
