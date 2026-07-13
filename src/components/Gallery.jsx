import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gallerySeeds } from '../data/content';

const CLONE_COUNT = 3;

export default function Gallery() {
  const slides = [
    ...gallerySeeds.slice(-CLONE_COUNT),
    ...gallerySeeds,
    ...gallerySeeds.slice(0, CLONE_COUNT),
  ];

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [index, setIndex] = useState(CLONE_COUNT);
  const [withTransition, setWithTransition] = useState(false);
  const [step, setStep] = useState(0);
  const [offset, setOffset] = useState(0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;
    const first = track.children[CLONE_COUNT];
    if (!first) return;

    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0') || 0;
    const slideWidth = first.getBoundingClientRect().width;
    const containerWidth = container.getBoundingClientRect().width;
    const isDesktop = window.innerWidth >= 768;

    setStep(slideWidth + gap);
    setOffset(isDesktop ? 0 : (containerWidth - slideWidth) / 2);
  }, []);

  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const goTo = (newIndex) => {
    setWithTransition(true);
    setIndex(newIndex);
  };

  const handleTransitionEnd = () => {
    if (index >= gallerySeeds.length + CLONE_COUNT) {
      setWithTransition(false);
      setIndex(index - gallerySeeds.length);
    } else if (index < CLONE_COUNT) {
      setWithTransition(false);
      setIndex(index + gallerySeeds.length);
    }
  };

  return (
    <section id="galeria" className="relative bg-ink-soft py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-red">Galeria</p>
          <h2 className="font-display mt-3 text-4xl uppercase text-white sm:text-5xl">
            Treinos, alunos e resultados
          </h2>
        </div>
      </div>

      <div className="relative mt-14">
        <div className="mx-auto max-w-7xl px-5">
          <div ref={containerRef} className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-4"
              style={{
                transform: `translateX(${offset - index * step}px)`,
                transition: withTransition ? 'transform 500ms ease' : 'none',
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {slides.map((item, i) => (
                <div
                  key={`${item.seed}-${i}`}
                  className="w-[86%] shrink-0 sm:w-[65%] md:w-[calc((100%-2rem)/3)]"
                >
                  <img
                    src={item.seed}
                    width={800}
                    height={1067}
                    alt={item.label}
                    className="aspect-3/4 h-full w-full rounded-xl object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Imagem anterior"
          onClick={() => goTo(index - 1)}
          className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-red md:left-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Próxima imagem"
          onClick={() => goTo(index + 1)}
          className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-red md:right-4"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
