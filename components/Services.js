import { services } from "@/data/content";

const icons = {
  pen: "✏️",
  code: "💻",
  spark: "✨",
  chart: "📈",
};

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-brand-600">What we do</p>
        <h2 className="mt-3 text-center text-3xl font-extrabold sm:text-4xl">Our Services</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-300">
          Everything your brand needs to stand out online, under one roof.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="group rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-2xl dark:bg-slate-800">
                {icons[s.icon]}
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
