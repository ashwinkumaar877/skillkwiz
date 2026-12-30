import Link from "next/link";
import { ShieldCheck, Layers, TrendingUp, Mail, Phone } from "lucide-react";

const highlights = [
  {
    icon: Layers,
    title: "Extensive Skill Library",
    description:
      "Comprehensive assessments covering technical, professional, and soft skills to help organizations evaluate candidates accurately.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Testing Centers",
    description:
      "Authenticated evaluations in content-aware environments with multi-layer identity verification for trusted hiring reports.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Credit Model",
    description:
      "Flexible pay-as-you-go pricing paired with Enterprise offerings designed to scale with growing recruitment demand.",
  },
];

export default function InvestorsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-white py-14 md:py-20 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#6e2221] mb-6">
            Investor Relations
          </h1>
          <p className="text-gray-700 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            SkillKwiz is transforming recruitment with authenticated skill
            assessments conducted in secure testing centers. Our purpose is to
            create lasting stakeholder value through reliable, data-driven
            hiring insights.
          </p>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] text-center mb-10">
            Why Invest in SkillKwiz
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <div className="w-12 h-12 rounded-full bg-[#c3dfff] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#00418d]" />
                </div>
                <h3 className="text-xl font-bold text-[#00418d] mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-[#00418d] text-white rounded-2xl p-8 md:p-12 text-center shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Connect With Our Leadership Team
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-8">
              For investor inquiries, partnerships, or to learn more about
              SkillKwiz&apos;s roadmap, please reach out directly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-sm">
              <a
                href="mailto:info@skillkwiz.com"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-full transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@skillkwiz.com
              </a>
              <a
                href="tel:+919740377330"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-full transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91-9740377330
              </a>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center justify-center bg-[#f6c648] text-[#00418d] font-semibold px-8 py-3 rounded-full hover:bg-opacity-90 transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
