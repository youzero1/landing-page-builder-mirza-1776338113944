export default function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white rounded-full opacity-5"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white rounded-full opacity-5"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent opacity-50"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
          Ready to build something amazing?
        </h2>
        <p className="text-xl text-primary-200 max-w-2xl mx-auto mb-10">
          Join 10,000+ developers and teams who use LaunchPad to ship faster. Start for free — no credit card needed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-white text-primary-700 font-bold px-8 py-4 rounded-xl text-lg hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Get started for free
          </button>
          <button className="w-full sm:w-auto border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-white/10 transition-all">
            Schedule a demo
          </button>
        </div>

        {/* Trust text */}
        <p className="text-primary-300 text-sm mt-8">
          Free plan forever · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
