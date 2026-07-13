import { MessageCircle, ChevronDown } from 'lucide-react';
import { whatsappLink } from '../data/content';
import heroImg from '../assets/images/hero.png';

export default function Hero() {
  return (
    <section id="topo" className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-24">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Personal trainer durante treino"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,10,10,0.97) 20%, rgba(10,10,10,0.75) 55%, rgba(225,6,0,0.25) 100%)',
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20">
        <p className="font-display text-sm uppercase tracking-[0.3em] text-red">
          Personal Trainer · Resultado real
        </p>
        <h1 className="font-display max-w-2xl text-5xl uppercase leading-[0.95] text-white sm:text-6xl md:text-7xl">
          Treino que <span className="text-gradient-red">transforma</span> seu corpo e sua rotina
        </h1>
        <p className="max-w-xl text-lg text-white/75">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Programas de treino
          personalizados, acompanhamento de perto e estratégia para você evoluir sem enrolação.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 text-base font-bold text-white shadow-lg shadow-red/30 transition hover:scale-105 hover:bg-red-light"
          >
            <MessageCircle className="h-5 w-5" />
            Quero começar meu treino
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-white transition hover:border-red hover:text-red"
          >
            Ver serviços
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para baixo"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce"
      >
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  );
}
