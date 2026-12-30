import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-12 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-8">
          {/* Left side — 2 portrait images side by side */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center">
            <div className="aspect-[3/4] relative overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                fill
                className="object-contain"
              />
            </div>
            <div className="aspect-[3/4] relative overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="max-w-xs mx-auto text-center px-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] leading-tight mb-3">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side — 2 portrait images side by side */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 items-center">
            <div className="aspect-[3/4] relative overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                fill
                className="object-contain"
              />
            </div>
            <div className="aspect-[3/4] relative overflow-hidden rounded-xl transition-transform duration-300 hover:-translate-y-1">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
