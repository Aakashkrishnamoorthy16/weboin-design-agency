export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-pink-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900" />
      <div className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 -z-10 h-96 w-96 rounded-full bg-accent-400/20 blur-3xl" />
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="animate-fadeUp text-sm font-semibold uppercase tracking-widest text-brand-600">
          PixelCraft Studio
        </p>
        <h1 className="animate-fadeUp mx-auto mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          We design brands &amp; websites{" "}
          <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
            people remember
          </span>
        </h1>
        <p className="animate-fadeUp mx-auto mt-6 max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
          A Chennai-based design agency helping startups and growing businesses
          look world-class online — from first sketch to launch day.
        </p>
        <div className="animate-fadeUp mt-10 flex flex-wrap justify-center gap-4">
          <a href="#contact" className="rounded-full bg-brand-600 px-8 py-3 font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700">
            Get Started
          </a>
          <a href="#portfolio" className="rounded-full border border-slate-300 px-8 py-3 font-semibold transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700">
            View Work
          </a>
        </div>
        <div className="animate-float mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-6 text-center">
          {[["120+", "Projects delivered"], ["8 yrs", "Design experience"], ["98%", "Happy clients"]].map(([n, l]) => (
            <div key={l}>
              <p className="text-2xl font-extrabold sm:text-3xl">{n}</p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
