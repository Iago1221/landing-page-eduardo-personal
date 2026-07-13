import { Dumbbell, Users, Smartphone, ClipboardList, MessageCircle } from 'lucide-react';
import { services, whatsappLink } from '../data/content';

const icons = { Dumbbell, Users, Smartphone, ClipboardList };

export default function Services() {
  return (
    <section id="servicos" className="relative bg-ink py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-red">O que eu ofereço</p>
          <h2 className="font-display mt-3 text-4xl uppercase text-white sm:text-5xl">
            Serviços pensados para o seu objetivo
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-ink-soft p-7 transition hover:-translate-y-1 hover:border-red/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red/15 text-red transition group-hover:bg-red group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display mt-6 text-xl uppercase text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <a
            href={whatsappLink('Olá! Quero saber mais sobre os serviços de personal trainer.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 text-base font-bold text-white transition hover:scale-105 hover:bg-red-light"
          >
            <MessageCircle className="h-5 w-5" />
            Qual serviço é ideal pra mim?
          </a>
        </div>
      </div>
    </section>
  );
}
