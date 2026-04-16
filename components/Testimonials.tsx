const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at Nexify',
    avatar: 'SC',
    avatarColor: 'bg-pink-400',
    quote: 'LaunchPad cut our deployment time from 2 hours to under 2 minutes. It\'s been a complete game-changer for our engineering team.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Founder at BuildCo',
    avatar: 'MJ',
    avatarColor: 'bg-blue-400',
    quote: 'I shipped my SaaS in a weekend using LaunchPad. The developer experience is absolutely phenomenal — nothing else comes close.',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Lead Engineer at Streamline',
    avatar: 'PP',
    avatarColor: 'bg-purple-400',
    quote: 'The analytics alone are worth every penny. We\'ve improved user retention by 40% just by acting on LaunchPad\'s insights.',
    rating: 5,
  },
  {
    name: 'Tom Richards',
    role: 'Solo Developer',
    avatar: 'TR',
    avatarColor: 'bg-green-400',
    quote: 'As a solo dev, I was drowning in infrastructure work. LaunchPad gave me my weekends back and let me focus on what matters.',
    rating: 5,
  },
  {
    name: 'Lisa Park',
    role: 'VP Engineering at Flowave',
    avatar: 'LP',
    avatarColor: 'bg-orange-400',
    quote: 'The security features are enterprise-grade. We passed our SOC2 audit in record time because LaunchPad had everything we needed.',
    rating: 5,
  },
  {
    name: 'Alex Rivera',
    role: 'Full-Stack Developer',
    avatar: 'AR',
    avatarColor: 'bg-teal-400',
    quote: 'I\'ve tried every platform out there. LaunchPad is the only one that truly feels like it was built for developers, by developers.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary-50 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Loved by builders worldwide
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Join thousands of developers and teams who ship faster with LaunchPad.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${t.avatarColor} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
