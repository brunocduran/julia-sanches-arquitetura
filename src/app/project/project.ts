import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CATEGORIES, PROJECTS, srcset, whatsappLink } from '../projects';

@Component({
  selector: 'app-project',
  imports: [RouterLink],
  templateUrl: './project.html',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class ProjectPage {
  private title = inject(Title);
  private meta = inject(Meta);

  /** Preenchido pela rota /projeto/:slug (withComponentInputBinding). */
  readonly slug = input.required<string>();

  readonly srcset = srcset;
  readonly year = new Date().getFullYear();

  readonly project = computed(() => PROJECTS.find((p) => p.slug === this.slug()) ?? PROJECTS[0]);
  readonly categoryTitle = computed(
    () => CATEGORIES.find((c) => c.id === this.project().category)?.title ?? '',
  );
  readonly nextProject = computed(() => {
    const i = PROJECTS.indexOf(this.project());
    return PROJECTS[(i + 1) % PROJECTS.length];
  });
  readonly whatsapp = computed(() =>
    whatsappLink(
      `Olá, Júlia! Vi o projeto ${this.project().title} no site e gostaria de conversar sobre um projeto.`,
    ),
  );

  /** Índice da imagem aberta em tela cheia (null = fechado). */
  readonly lightbox = signal<number | null>(null);

  constructor() {
    // O componente é reaproveitado ao ir de um projeto para o próximo, então reage à troca de slug.
    effect(() => {
      const p = this.project();
      this.lightbox.set(null);
      this.title.setTitle(`${p.title} · Júlia Sanches Arquitetura`);
      this.meta.updateTag({ name: 'description', content: `${p.subtitle} ${p.description}` });
    });
  }

  ngOnDestroy() {
    this.title.setTitle('Júlia Sanches · Arquitetura e Interiores');
  }

  open(i: number) {
    this.lightbox.set(i);
  }

  close() {
    this.lightbox.set(null);
  }

  step(delta: number) {
    const i = this.lightbox();
    if (i === null) return;
    const n = this.project().images.length;
    this.lightbox.set((i + delta + n) % n);
  }

  onKey(e: KeyboardEvent) {
    if (this.lightbox() === null) return;
    if (e.key === 'Escape') this.close();
    else if (e.key === 'ArrowRight') this.step(1);
    else if (e.key === 'ArrowLeft') this.step(-1);
  }
}
