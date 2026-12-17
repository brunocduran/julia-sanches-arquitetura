import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

/** Animação de entrada dos elementos `.reveal`. Retorna a função de limpeza. */
export function revealOnScroll(root: HTMLElement): () => void {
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

/** Rolagem suave até uma seção, descontando o menu fixo. */
export function scrollToSection(id: string) {
  gsap.to(window, {
    duration: 1.15,
    scrollTo: { y: `#${id}`, offsetY: 90 },
    ease: 'power3.inOut',
  });
}
