function QuoteSection() {
  return (
    <section className="relative h-full overflow-hidden rounded-2xl bg-[#f2ecff] border border-lavender-200 shadow-card p-5 flex flex-col justify-between text-center">
      {/* Top Quote */}
      <div className="relative z-10 pt-1">
        <span
          aria-hidden="true"
          className="block font-serif text-3xl leading-none text-purple-600/75 select-none"
        >
          &ldquo;
        </span>
        <blockquote className="mt-0.5 font-handwritten text-2xl sm:text-[1.6rem] font-bold leading-tight text-purple-900 px-1">
          &ldquo;Your safety is not a privilege, it&apos;s your right.&rdquo;
        </blockquote>
        <span
          aria-hidden="true"
          className="inline-block mt-1 text-purple-600 text-base leading-none"
        >
          &#9825;
        </span>
      </div>

      {/* Women Unity Illustration seamlessly integrated into lavender card */}
      <div className="relative -mt-8 -mx-5 flex items-end justify-center pointer-events-none select-none">
        <img
          src="/images/about-unity-quote.jpg"
          alt="Four women standing together shoulder-to-shoulder representing confidence, unity, and support"
          className="w-full max-w-[300px] h-auto object-contain block"
        />
      </div>

      {/* Bottom Label Pill */}
      <div className="relative z-10 -mt-3 flex justify-center pb-0.5">
        <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-gradient-to-r from-purple-800 to-purple-600 text-white font-handwritten text-xl tracking-wide shadow-sm">
          Stronger Together &#9825;
        </span>
      </div>
    </section>
  )
}

export default QuoteSection
