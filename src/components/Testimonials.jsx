import { Quote, Star } from 'lucide-react';
import { testimonials } from '../data/content';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="relative bg-ink py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-red">Depoimentos</p>
          <h2 className="font-display mt-3 text-4xl uppercase text-white sm:text-5xl">
            Quem treina comigo, aprova
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-ink-soft p-7"
            >
              <Quote className="h-7 w-7 text-red" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/75">{t.quote}</p>
              <div className="mt-6 flex items-center gap-1 text-red">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-red" />
                ))}
              </div>
              <div className="mt-3 border-t border-white/10 pt-4">
                <p className="font-display text-lg uppercase text-white">{t.name}</p>
                <p className="text-xs uppercase tracking-wide text-white/50">{t.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
