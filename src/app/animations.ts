import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Animação de entrada dos elementos `.reveal`. Retorna a função de limpeza. */
export function revealOnScroll(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.reveal', root).forEach((el) =>
      gsap.from(el, {
        y: 42,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }),
    );
  }, root);
  ScrollTrigger.refresh();
  return () => ctx.revert();
}
