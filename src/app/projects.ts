export type Category = 'residencial' | 'interiores' | 'comercial';

export interface ProjectImage {
  /** Caminho base da imagem, sem extensão (ex.: /assets/projects/x/X-1). */
  base: string;
  alt: string;
}

export interface Project {
  slug: string;
  category: Category;
  title: string;
  subtitle: string;
  year: string;
  /** Texto exibido na página do projeto. */
  description: string;
  /** Ficha técnica. Campos vazios não aparecem no site. */
  scope: string;
  location?: string;
  area?: string;
  images: ProjectImage[];
}

export interface CategoryInfo {
  id: Category;
  n: string;
  title: string;
  tagline: string;
  desc: string;
  cover: ProjectImage;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'residencial',
    n: '01',
    title: 'Residencial',
    tagline: 'Casas que acolhem o cotidiano.',
    desc: 'Casas e apartamentos pensados a partir da luz, do percurso e dos materiais que envelhecem bem.',
    cover: {
      base: '/assets/residencial',
      alt: 'Fachada de residência contemporânea com volume escuro e painel de madeira ripada',
    },
  },
  {
    id: 'interiores',
    n: '02',
    title: 'Interiores',
    tagline: 'Interiores feitos para permanecer.',
    desc: 'Ambientes de atmosfera silenciosa, com marcenaria sob medida e uma paleta contínua.',
    cover: {
      base: '/assets/interiores',
      alt: 'Hall de dormitório com espelho oval, painel ripado e cabideiros',
    },
  },
  {
    id: 'comercial',
    n: '03',
    title: 'Comercial',
    tagline: 'Espaços que expressam identidade.',
    desc: 'Espaços de marca e hospitalidade em que a arquitetura conduz a experiência.',
    cover: {
      base: '/assets/comercial',
      alt: 'Área externa com árvore central, mesa redonda de madeira e muro de pedra',
    },
  },
];

const img = (folder: string, name: string, n: number, alt: string): ProjectImage => ({
  base: `/assets/projects/${folder}/${name}-${n}`,
  alt,
});

export const PROJECTS: Project[] = [
  {
    slug: 'casa-varanda',
    category: 'residencial',
    title: 'Casa Varanda',
    subtitle: 'Integração, luz e permanência.',
    year: '2024',
    scope: 'Projeto arquitetônico',
    description:
      'Uma fachada de volumes claros e linhas horizontais que se abre para a rua com generosidade. O muro de pedra natural da garagem, a porta pivotante em ripado escuro e a iluminação embutida no beiral criam uma chegada marcante, enquanto o paisagismo tropical suaviza a geometria e conecta a casa ao entorno.',
    images: [
      img(
        'residencial1',
        'Residencial1',
        1,
        'Fachada da Casa Varanda com volumes brancos, garagem em pedra natural e paisagismo tropical',
      ),
      img(
        'residencial1',
        'Residencial1',
        2,
        'Detalhe da garagem com iluminação embutida no beiral e porta pivotante ripada',
      ),
    ],
  },
  {
    slug: 'residencia-horizonte',
    category: 'residencial',
    title: 'Residência Horizonte',
    subtitle: 'Geometria limpa em diálogo com a paisagem.',
    year: '2024',
    scope: 'Projeto arquitetônico e interiores',
    description:
      'Na área social, o painel em madeira e o ripado escuro organizam a parede principal e escondem portas e funções. A iluminação indireta em sanca e as cortinas em tecido leve criam uma luz difusa durante todo o dia, e o hall de entrada ganha um espelho iluminado que amplia o espaço.',
    images: [
      img(
        'residencial2',
        'Residencial2',
        1,
        'Sala com painel de madeira, ripado escuro e iluminação indireta',
      ),
      img(
        'residencial2',
        'Residencial2',
        2,
        'Sala de estar com sofá claro, cortinas leves e painel de TV em madeira',
      ),
      img('residencial2', 'Residencial2', 3, 'Hall com aparador em madeira e espelho iluminado'),
    ],
  },
  {
    slug: 'apartamento-luz',
    category: 'interiores',
    title: 'Apartamento Luz',
    subtitle: 'Texturas naturais e uma atmosfera silenciosa.',
    year: '2025',
    scope: 'Projeto de interiores',
    description:
      'Uma cozinha de tons neutros em que a marcenaria do piso ao teto integra eletrodomésticos e armazenamento. A ilha em pedra clara se torna o centro da casa, e a janela sobre a bancada traz o verde para dentro e ilumina a área de preparo.',
    images: [
      img(
        'interiores1',
        'Interiores1',
        1,
        'Cozinha com marcenaria em tom neutro, bancada em pedra clara e janela para o jardim',
      ),
      img(
        'interiores1',
        'Interiores1',
        2,
        'Vista da cozinha com ilha em pedra e eletrodomésticos embutidos',
      ),
      img(
        'interiores1',
        'Interiores1',
        3,
        'Ilha da cozinha em pedra clara e armários sem puxadores aparentes',
      ),
    ],
  },
  {
    slug: 'casa-essencial',
    category: 'interiores',
    title: 'Casa Essencial',
    subtitle: 'Marcenaria sob medida e continuidade visual.',
    year: '2024',
    scope: 'Projeto de interiores',
    description:
      'Armários do piso ao teto em um único tom transformam a circulação em closet sem interromper o percurso. No fim do corredor, a penteadeira com espelho iluminado e nichos em madeira funciona como ponto focal e como um momento de pausa na rotina.',
    images: [
      img(
        'interiores2',
        'Interiores2',
        1,
        'Closet com armários do piso ao teto e penteadeira iluminada',
      ),
      img('interiores2', 'Interiores2', 2, 'Penteadeira com espelho iluminado e nichos em madeira'),
      img('interiores2', 'Interiores2', 3, 'Corredor de closet com marcenaria contínua'),
      img('interiores2', 'Interiores2', 4, 'Vista frontal da penteadeira com cadeira estofada'),
    ],
  },
  {
    slug: 'loja-ripado',
    category: 'comercial',
    title: 'Loja Ripado',
    subtitle: 'Materialidade que conduz a experiência.',
    year: '2025',
    scope: 'Projeto de interiores',
    description:
      'O ripado escuro e as linhas de LED desenham o espaço e criam uma atmosfera imersiva. Estação de trabalho, área de estar e expositores foram pensados juntos, para que a iluminação e a marcenaria reforcem a identidade do ambiente.',
    images: [
      img(
        'comercial1',
        'Comercial1',
        1,
        'Ambiente com painel ripado escuro, prateleiras expositoras e iluminação em LED',
      ),
      img('comercial1', 'Comercial1', 2, 'Estação de trabalho com iluminação em LED rosa e azul'),
      img('comercial1', 'Comercial1', 3, 'Área de estar com sofá cinza e estação de trabalho'),
    ],
  },
  {
    slug: 'studio-terracota',
    category: 'comercial',
    title: 'Studio Terracota',
    subtitle: 'Identidade, ritmo e acolhimento.',
    year: '2024',
    scope: 'Projeto de interiores',
    description:
      'Paleta clara, iluminação indireta e mobiliário de formas orgânicas compõem um ambiente acolhedor. Os painéis da parede principal dão ritmo ao espaço, e as prateleiras iluminadas recebem objetos que trazem personalidade.',
    images: [
      img(
        'comercial2',
        'Comercial2',
        1,
        'Ambiente claro com poltrona orgânica e prateleira com iluminação indireta',
      ),
      img('comercial2', 'Comercial2', 2, 'Parede em painéis com pendentes e iluminação suave'),
    ],
  },
];

export const WHATSAPP_NUMBER = '5517996310520';

export function whatsappLink(
  message = 'Olá, Júlia! Vim pelo site e gostaria de conversar sobre um projeto.',
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** srcset com as versões WebP otimizadas (geradas a partir das fotos originais). */
export function srcset(base: string) {
  return `${base}-800.webp 800w, ${base}-1600.webp 1600w`;
}
