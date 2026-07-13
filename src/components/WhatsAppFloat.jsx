import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data/content';

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:scale-110 md:h-16 md:w-16"
    >
      <MessageCircle className="h-7 w-7 fill-white" strokeWidth={0} />
      <span className="absolute h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
    </a>
  );
}
