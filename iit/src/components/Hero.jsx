export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-[#5c2c1d] to-[#d78c52] text-white py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-start">
        {/* Heading */}
        <h1 className="text-5xl font-bold leading-tight mb-6 max-w-2xl">
          Your Gateway To{" "}
          <span className="text-orange-400">Breakthrough Moments.</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg max-w-xl">
          From bold ideas to real impact — we’re with you at every step of the startup journey.
        </p>
      </div>
    </section>
  );
}

