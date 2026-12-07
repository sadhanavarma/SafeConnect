function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#f4eeff] via-[#faf8ff] to-[#efe7ff] border-b border-lavender-200/80">
      {/* Desktop Seamless Blended Illustration Layer (no box, no border) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none select-none"
      >
        <div className="relative max-w-[1440px] mx-auto h-full flex items-end justify-end">
          <img
            src="/images/about-hero-banner.jpg"
            alt=""
            className="h-full max-h-[340px] xl:max-h-[370px] w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_right,transparent_0%,black_16%,black_92%,transparent_100%)]"
          />
        </div>
        {/* Subtle left-side lavender veil ensuring crisp readability */}
        <div className="absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-[#f4eeff] via-[#f6f1ff]/85 to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-4 lg:py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center lg:min-h-[280px] xl:min-h-[310px] gap-6">
          {/* Left Side */}
          <div className="lg:col-span-6 space-y-3.5 min-w-0 animate-fade-in-up">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-lavender-200/75 text-purple-900 text-xs font-bold uppercase tracking-wider">
              ABOUT US
            </span>

            <div>
              <h1 className="text-3xl sm:text-4xl xl:text-[2.65rem] font-extrabold tracking-tight text-purple-900 leading-tight">
                Together for a{' '}
                <span className="font-handwritten text-4xl sm:text-5xl xl:text-[3.25rem] font-bold text-purple-700">
                  Safer Tomorrow
                </span>{' '}
                <span aria-hidden="true" className="text-purple-600 font-normal">
                  &#9825;
                </span>
              </h1>
              {/* Small Decorative Purple Underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 12"
                className="mt-1.5 w-36 sm:w-44 h-2.5 text-purple-500"
                fill="none"
              >
                <path
                  d="M2 8 C46 2, 118 2, 178 7"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="text-sm sm:text-[15px] text-navy-800 leading-relaxed max-w-xl">
              SafeConnect is a digital safety and student support platform designed to help school
              students, college students and working professionals understand online risks, access
              practical guidance and find appropriate support when they need it.
            </p>
          </div>

          {/* Center Woman Visual Window on Desktop */}
          <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

          {/* Right Side Handwritten Skyline Caption on Desktop */}
          <div className="hidden lg:flex lg:col-span-3 justify-end items-start self-start pt-4">
            <div className="-rotate-2 text-center pr-2 xl:pr-6">
              <p className="font-handwritten text-2xl xl:text-[1.65rem] leading-tight text-purple-900">
                Safe Digital Spaces,
                <br />
                Stronger Communities.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Seamless Blended Illustration */}
        <div className="lg:hidden relative mt-5 -mx-4 sm:-mx-6">
          <img
            src="/images/about-hero-banner.jpg"
            alt="Confident young Indian woman in purple jacket against a soft lavender city skyline with decorative leaves"
            className="w-full h-auto object-contain block [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_100%)]"
          />
          <p className="font-handwritten text-xl sm:text-2xl text-purple-900 text-center pb-2 -mt-2">
            Safe Digital Spaces, Stronger Communities.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutHero
