import Image from "next/image";
import { projects } from "@/data/content";

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-slate-50 py-24 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-brand-600">Selected work</p>
        <h2 className="mt-3 text-center text-3xl font-extrabold sm:text-4xl">Our Portfolio</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600 dark:text-slate-300">
          A few recent projects we are proud of.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-xl dark:bg-slate-900">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
                  {p.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-500">Case study available on request</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
