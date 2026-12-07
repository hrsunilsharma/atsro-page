
export default function Disclaimer() {
  return (
    <main className="min-h-screen bg-[#0b0614] px-5 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-amber-300 hover:underline">
          ← Back to Home
        </a>

        <h1 className="mt-8 text-4xl font-bold text-amber-300">
          Disclaimer
        </h1>

        <p className="mt-4 text-gray-400">
          Last Updated: November 2026
        </p>

        <section className="mt-10 space-y-6 leading-8 text-gray-300">
          <div>
            <h2 className="text-xl font-bold text-white">
              1. General Information
            </h2>
            <p>
              The information on this website is provided for general
              informational and astrology-related guidance purposes only.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              2. No Guaranteed Results
            </h2>
            <p>
              Astrology consultations are based on traditional beliefs
              and interpretations. We do not guarantee specific outcomes
              in love, marriage, career, business or personal matters.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              3. Personal Decisions
            </h2>
            <p>
              Any decision you make after receiving consultation is
              your own responsibility. Please use your personal judgment.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              4. Not Professional Advice
            </h2>
            <p>
              Astrology guidance is not a substitute for professional
              medical, legal, financial or psychological advice.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              5. Contact
            </h2>
            <p>
              For questions about this Disclaimer, contact us using
              the details provided on this website.
            </p>
          </div>
        </section>

        <p className="mt-12 border-t border-amber-300/20 pt-6 text-sm text-gray-500">
          © 2026 AstroGuide. All Rights Reserved.
        </p>
      </div>
    </main>
  );
}
