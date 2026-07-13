import { trainer, aboutStats } from '../data/content';
import aboutImg from '../assets/images/quem-sou-eu.jpeg';

export default function About() {
  return (
    <section id="sobre" className="relative bg-ink-soft py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-2 md:items-center">
        <div className="relative">
          <div className="aspect-4/5 overflow-hidden rounded-2xl">
            <img
              src={aboutImg}
              alt={trainer.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-xl bg-red px-6 py-4 shadow-xl sm:-right-8">
            <p className="font-display text-3xl text-white">8+</p>
            <p className="text-xs uppercase tracking-wide text-white/90">anos de experiência</p>
          </div>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-[0.3em] text-red">Quem sou eu</p>
          <h2 className="font-display mt-3 text-4xl uppercase text-white sm:text-5xl">
            {trainer.name}
          </h2>
          <p className="mt-6 text-white/70 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="mt-4 text-white/70 leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
            fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
            qui officia deserunt mollit anim id est laborum.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="font-display text-3xl text-red sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
