import { MessageCircle, MapPin, Mail } from 'lucide-react';
import { trainer, whatsappLink } from '../data/content';

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contato" className="relative overflow-hidden bg-ink-soft pt-24">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <h2 className="font-display text-4xl uppercase text-white sm:text-5xl">
          Pronto para <span className="text-gradient-red">mudar de nível?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/65">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fale agora comigo pelo
          WhatsApp e monte o seu plano de treino.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-red px-8 py-4 text-base font-bold text-white shadow-lg shadow-red/30 transition hover:scale-105 hover:bg-red-light"
        >
          <MessageCircle className="h-5 w-5" />
          Chamar no WhatsApp
        </a>
      </div>

      <div className="mt-20 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-sm text-white/60 md:flex-row md:justify-between">
          <p className="font-display text-lg uppercase text-white">
            {trainer.name}
            <span className="text-red">.</span>
          </p>

          <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-red">
              <MessageCircle className="h-4 w-4" /> (11) 99999-9999
            </a>
            <a href={`mailto:${trainer.email}`} className="flex items-center gap-2 transition hover:text-red">
              <Mail className="h-4 w-4" /> {trainer.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {trainer.city}
            </span>
            <a href="#" className="flex items-center gap-2 transition hover:text-red">
              <InstagramIcon className="h-4 w-4" /> {trainer.instagram}
            </a>
          </div>
        </div>
        <p className="border-t border-white/5 py-5 text-center text-xs text-white/35">
          © {new Date().getFullYear()} {trainer.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
