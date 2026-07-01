import ModelPlaceholder from "./ModelPlaceholder";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-center justify-center px-4 pt-28 pb-16 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="glass-panel animate-fade-in-up max-w-lg rounded-[2rem] p-8 sm:p-10">
            <span className="glass-panel-strong inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--accent)]">
              Spring / Summer Edit
            </span>
            <h1 className="font-display mt-5 text-4xl leading-[1.1] text-[color:var(--ink)] sm:text-5xl">
              Soft silhouettes,
              <br />
              <span className="italic text-[color:var(--accent)]">liquid</span> movement.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[color:var(--ink-soft)] sm:text-lg">
              Discover a curated edit of fluid dresses, featherweight outerwear, and
              second-skin knits — designed for effortless, everyday elegance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="rounded-full bg-[color:var(--brand)] px-7 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                Shop the Collection
              </a>
              <a
                href="#catalog"
                className="glass-panel-strong rounded-full px-7 py-3 text-sm font-semibold text-[color:var(--ink)] transition-transform hover:scale-105 active:scale-95"
              >
                New Arrivals
              </a>
            </div>
          </div>
        </div>

        <div className="relative order-1 mx-auto aspect-[4/5] w-full max-w-md lg:order-2">
          <div className="animate-blob-slow absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[color:var(--blob-1)] to-[color:var(--blob-2)] opacity-40 blur-2xl" />
          <ModelPlaceholder
            palette={["#f0c7d8", "#c1a3de"]}
            seed="hero"
            className="relative h-full w-full rounded-[3rem] shadow-2xl"
          />
          <div className="glass-panel-strong absolute -bottom-6 -left-6 flex items-center gap-3 rounded-2xl px-5 py-3 shadow-xl">
            <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--accent)]" />
            <p className="text-sm font-medium text-[color:var(--ink)]">Cash on Delivery available across Bangladesh</p>
          </div>
        </div>
      </div>
    </section>
  );
}
