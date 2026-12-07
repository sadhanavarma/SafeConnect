function WhySafeConnectSection() {
  return (
    <section className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-b from-white via-white to-lavender-50/80 border border-lavender-200/90 shadow-card p-6 flex flex-col justify-between">
      {/* Subtle Bottom-Left Decorative Lavender Leaves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 110 110"
        className="absolute -bottom-2 -left-2 w-24 h-auto text-purple-300/45 pointer-events-none"
        fill="currentColor"
      >
        <path d="M8 108 C14 74 34 52 64 42 C50 66 34 88 14 108 Z" />
        <path d="M26 108 C36 84 56 72 84 68 C66 86 46 98 30 108 Z" opacity="0.7" />
      </svg>

      <div className="relative space-y-3.5">
        <h2 className="text-2xl font-extrabold text-purple-900 leading-tight">
          Why{' '}
          <span className="font-handwritten text-3xl font-bold text-purple-700">
            SafeConnect?
          </span>{' '}
          <span aria-hidden="true" className="text-purple-600 font-normal text-xl">
            &#9825;
          </span>
        </h2>

        <p className="text-xs sm:text-[13.5px] text-navy-700 leading-relaxed">
          Online problems can be confusing and stressful. Many people do not know what steps to
          take, how to prepare a complaint or where to find reliable support. SafeConnect brings
          digital safety learning, practical guidance and support resources together in one place.
        </p>
      </div>

      <p className="relative mt-6 pt-3 font-handwritten text-xl sm:text-[1.4rem] leading-snug text-purple-900 -rotate-1 pl-4">
        Because everyone deserves to feel safe online. &#9825;
      </p>
    </section>
  )
}

export default WhySafeConnectSection
