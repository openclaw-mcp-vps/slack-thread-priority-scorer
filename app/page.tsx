export default function Home() {
  const faqs = [
    {
      q: "How does the AI scoring work?",
      a: "Our AI analyzes thread content, participant roles, keyword urgency, and response patterns to assign a 0–100 priority score to every Slack thread in real-time."
    },
    {
      q: "Does it work with private channels?",
      a: "Yes. After OAuth authorization, you choose which channels to monitor — including private ones — and the scorer only processes threads you explicitly enable."
    },
    {
      q: "Can I customize the scoring criteria?",
      a: "Absolutely. You can define custom keywords, weight specific participants higher, and set threshold alerts so your dashboard reflects your team's priorities."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Slack Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Score Slack threads by{" "}
          <span className="text-[#58a6ff]">business impact urgency</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          AI analyzes your Slack threads and assigns priority scores based on keywords, participants, and context — so engineering managers never miss a critical discussion.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $19/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* How it works */}
      <section className="mb-20 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "🔗", title: "Connect Slack", desc: "OAuth in seconds. Choose which channels to monitor." },
          { icon: "🤖", title: "AI Scores Threads", desc: "Real-time analysis of content, participants, and urgency signals." },
          { icon: "📊", title: "Prioritized Dashboard", desc: "See ranked threads so you act on what matters most." }
        ].map((step) => (
          <div key={step.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{step.icon}</div>
            <h3 className="text-white font-semibold mb-2">{step.title}</h3>
            <p className="text-sm text-[#8b949e]">{step.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited Slack workspaces",
              "Real-time thread scoring",
              "Custom keyword & participant weights",
              "Priority alert notifications",
              "30-day scoring history"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Slack Thread Priority Scorer. All rights reserved.
      </footer>
    </main>
  );
}
