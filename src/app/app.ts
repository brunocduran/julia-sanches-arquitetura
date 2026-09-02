import { AfterViewInit, Component, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
type Category = 'residencial' | 'interiores' | 'comercial';
interface Project {
  slug: string;
  category: Category;
  title: string;
  subtitle: string;
  year: string;
  cover: string;
  images: string[];
}
const PROJECTS: Project[] = [
  {
    slug: 'casa-varanda',
    category: 'residencial',
    title: 'Casa Varanda',
    subtitle: 'Integração, luz e permanência.',
    year: '2024',
    cover: '/assets/projects/residencial1/Residencial1-1.jpg',
    images: [
      '/assets/projects/residencial1/Residencial1-1.jpg',
      '/assets/projects/residencial1/Residencial1-2.jpg',
    ],
  },
  {
    slug: 'residencia-horizonte',
    category: 'residencial',
    title: 'Residência Horizonte',
    subtitle: 'Geometria limpa em diálogo com a paisagem.',
    year: '2024',
    cover: '/assets/projects/residencial2/Residencial2-1.jpeg',
    images: [
      '/assets/projects/residencial2/Residencial2-1.jpeg',
      '/assets/projects/residencial2/Residencial2-2.jpeg',
      '/assets/projects/residencial2/Residencial2-3.jpeg',
    ],
  },
  {
    slug: 'apartamento-luz',
    category: 'interiores',
    title: 'Apartamento Luz',
    subtitle: 'Texturas naturais e uma atmosfera silenciosa.',
    year: '2025',
    cover: '/assets/projects/interiores1/Interiores1-1.jpeg',
    images: [
      '/assets/projects/interiores1/Interiores1-1.jpeg',
      '/assets/projects/interiores1/Interiores1-2.jpeg',
      '/assets/projects/interiores1/Interiores1-3.jpeg',
    ],
  },
  {
    slug: 'casa-essencial',
    category: 'interiores',
    title: 'Casa Essencial',
    subtitle: 'Marcenaria sob medida e continuidade visual.',
    year: '2024',
    cover: '/assets/projects/interiores2/Interiores2-1.jpeg',
    images: [
      '/assets/projects/interiores2/Interiores2-1.jpeg',
      '/assets/projects/interiores2/Interiores2-2.jpeg',
      '/assets/projects/interiores2/Interiores2-3.jpeg',
      '/assets/projects/interiores2/Interiores2-4.jpeg',
    ],
  },
  {
    slug: 'loja-ripado',
    category: 'comercial',
    title: 'Loja Ripado',
    subtitle: 'Materialidade que conduz a experiência.',
    year: '2025',
    cover: '/assets/projects/comercial1/Comercial1-1.jpeg',
    images: [
      '/assets/projects/comercial1/Comercial1-1.jpeg',
      '/assets/projects/comercial1/Comercial1-2.jpeg',
      '/assets/projects/comercial1/Comercial1-3.jpeg',
    ],
  },
  {
    slug: 'studio-terracota',
    category: 'comercial',
    title: 'Studio Terracota',
    subtitle: 'Identidade, ritmo e acolhimento.',
    year: '2024',
    cover: '/assets/projects/comercial2/Comercial2-1.jpeg',
    images: [
      '/assets/projects/comercial2/Comercial2-1.jpeg',
      '/assets/projects/comercial2/Comercial2-2.jpeg',
    ],
  },
];
@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  private document = inject(DOCUMENT);
  projects = PROJECTS;
  activeSection = signal('home');
  selectedProject?: Project;
  menuOpen = false;
  constructor() {
    gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);
    const slug = this.document.location.pathname.match(/^\/projeto\/([^/]+)/)?.[1];
    this.selectedProject = PROJECTS.find((p) => p.slug === slug);
  }
  ngAfterViewInit() {
    if (this.selectedProject) {
      this.document.defaultView?.scrollTo(0, 0);
      return;
    }
    ScrollTrigger.getAll().forEach((t) => t.kill());
    ['home', 'residencial', 'interiores', 'comercial', 'sobre', 'contato'].forEach((id) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => this.activeSection.set(id),
        onEnterBack: () => this.activeSection.set(id),
      }),
    );
    gsap.utils
      .toArray<HTMLElement>('.reveal')
      .forEach((el) =>
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
      );
    ScrollTrigger.refresh();
  }
  scrollTo(id: string) {
    this.menuOpen = false;
    gsap.to(window, {
      duration: 1.15,
      scrollTo: { y: `#${id}`, offsetY: 90 },
      ease: 'power3.inOut',
    });
  }
  categoryProjects(category: Category) {
    return this.projects.filter((p) => p.category === category);
  }
  openProject(project: Project) {
    history.pushState({}, '', `/projeto/${project.slug}`);
    this.selectedProject = project;
    requestAnimationFrame(() => window.scrollTo(0, 0));
  }
  closeProject() {
    history.pushState({}, '', '/');
    this.selectedProject = undefined;
    requestAnimationFrame(() => this.ngAfterViewInit());
  }
  ngOnDestroy() {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
