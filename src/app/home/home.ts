import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CATEGORIES, Category, PROJECTS, srcset, whatsappLink } from '../projects';

const SECTION_IDS = [
  'home',
  'residencial',
  'interiores',
  'comercial',
  'sobre',
  'processo',
  'contato',
];

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule],
  templateUrl: './home.html',
})
export class Home {
  private document = inject(DOCUMENT);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly categories = CATEGORIES;
  readonly srcset = srcset;
  readonly whatsapp = whatsappLink();
  readonly year = new Date().getFullYear();

  readonly navItems = [
    { id: 'home', label: 'Home' },
    { id: 'residencial', label: 'Residencial' },
    { id: 'interiores', label: 'Interiores' },
    { id: 'comercial', label: 'Comercial' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'contato', label: 'Contato' },
  ];

  readonly steps = [
    {
      title: 'Conversa inicial',
      text: 'Entendemos sua rotina, seus desejos, o orçamento e o prazo. Quando necessário, fazemos uma visita ao local.',
    },
    {
      title: 'Estudo preliminar',
      text: 'Apresentamos a primeira proposta com plantas, referências e imagens em 3D para você visualizar o espaço.',
    },
    {
      title: 'Projeto executivo',
      text: 'Detalhamos marcenaria, iluminação, revestimentos e acabamentos para que a obra aconteça sem improvisos.',
    },
    {
      title: 'Acompanhamento',
      text: 'Seguimos próximos durante a execução, tirando dúvidas e cuidando dos detalhes até a entrega.',
    },
  ];

  readonly projectTypes = ['Residencial', 'Interiores', 'Comercial', 'Ainda não sei'];

  private animations?: Promise<typeof import('../animations')>;

  activeSection = signal('home');
  menuOpen = signal(false);
  form = { name: '', type: '', city: '', message: '' };

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const win = this.document.defaultView!;
      let scheduled = false;
      const update = () => {
        scheduled = false;
        const marker = win.innerHeight * 0.45;
        let active = SECTION_IDS[0];
        for (const id of SECTION_IDS) {
          const el = this.document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= marker) active = id;
        }
        // "Processo" fica entre Sobre e Contato, mas não tem item no menu.
        this.activeSection.set(active === 'processo' ? 'sobre' : active);
      };
      const onScroll = () => {
        if (!scheduled) {
          scheduled = true;
          win.requestAnimationFrame(update);
        }
      };
      win.addEventListener('scroll', onScroll, { passive: true });
      win.addEventListener('resize', onScroll);
      update();
      destroyRef.onDestroy(() => {
        win.removeEventListener('scroll', onScroll);
        win.removeEventListener('resize', onScroll);
      });

      let killed = false;
      let cleanup = () => {};
      destroyRef.onDestroy(() => {
        killed = true;
        cleanup();
      });
      this.animations = import('../animations');
      this.animations.then(({ revealOnScroll }) => {
        if (!killed) cleanup = revealOnScroll(this.host.nativeElement);
      });
    });
  }

  projectsOf(category: Category) {
    return PROJECTS.filter((p) => p.category === category);
  }

  scrollTo(id: string) {
    this.menuOpen.set(false);
    if (!this.animations) {
      this.document.getElementById(id)?.scrollIntoView();
      return;
    }
    this.animations.then(({ scrollToSection }) => scrollToSection(id));
  }

  sendQuote() {
    const f = this.form;
    const lines = [
      'Olá, Júlia! Vim pelo site e gostaria de um orçamento.',
      f.name && `Nome: ${f.name}`,
      f.type && `Tipo de projeto: ${f.type}`,
      f.city && `Cidade: ${f.city}`,
      f.message && `Sobre o projeto: ${f.message}`,
    ].filter(Boolean);
    this.document.defaultView?.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
  }
}
