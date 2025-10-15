import type { LucideIcon } from "lucide-react";
import { BarChart, Briefcase, DraftingCompass, Globe, PenTool, Users } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Início" },
  { href: "/about", label: "Sobre" },
  { href: "/services", label: "Serviços" },
  { href: "/case-studies", label: "Cases" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contato" },
];

export type Stat = {
  value: number;
  label: string;
  suffix?: string;
};

export const stats: Stat[] = [
  { value: 15, label: "Anos de Experiência" },
  { value: 250, label: "Clientes Atendidos", suffix: "+" },
  { value: 98, label: "Taxa de Sucesso de Projetos", suffix: "%" },
  { value: 12, label: "Membros da Equipe" },
];

export type TimelineEvent = {
  year: number;
  title: string;
  description: string;
};

export const timelineEvents: TimelineEvent[] = [
  { year: 2009, title: "Empresa Fundada", description: "Nossa jornada começou com uma equipe pequena e uma grande visão." },
  { year: 2011, title: "Primeiro Grande Cliente", description: "Conquistamos nosso primeiro cliente de nível empresarial, um marco significativo." },
  { year: 2015, title: "Serviços Expandidos", description: "Introduzimos um novo conjunto de serviços para atender à crescente demanda do mercado." },
  { year: 2018, title: "Novo Escritório Aberto", description: "Expandimos nossa presença física para uma nova cidade para melhor atender nossos clientes." },
  { year: 2022, title: "Equipe Dobrou de Tamanho", description: "Nossa equipe cresceu para mais de 10 profissionais apaixonados." },
  { year: 2024, title: "Prêmio da Indústria", description: "Reconhecidos pela excelência e inovação em nosso campo." },
];

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  { slug: "consultoria-estrategica", title: "Consultoria Estratégica", shortDescription: "Guiando seu negócio para o crescimento sustentável e liderança de mercado.", description: "Nossos serviços de consultoria estratégica fornecem um roteiro claro para o sucesso. Analisamos seu mercado, identificamos oportunidades e desenvolvemos estratégias acionáveis alinhadas aos seus objetivos de negócios.", benefits: ["Insights baseados em dados", "Vantagem competitiva", "Planejamento de crescimento a longo prazo"], icon: Globe },
  { slug: "analise-de-mercado", title: "Análise de Mercado", shortDescription: "Pesquisa de mercado aprofundada para informar suas decisões de negócios.", description: "Realizamos análises de mercado abrangentes para fornecer insights profundos sobre tendências do setor, comportamento do consumidor e cenários competitivos. Esses dados capacitam você a tomar decisões informadas.", benefits: ["Entender as necessidades do cliente", "Identificar tendências de mercado", "Mitigar riscos"], icon: BarChart },
  { slug: "desenvolvimento-de-marca", title: "Desenvolvimento de Marca", shortDescription: "Construindo uma marca forte e memorável que ressoa com seu público.", description: "Sua marca é mais do que apenas um logotipo. Ajudamos você a desenvolver uma identidade de marca completa, desde a mensagem e a voz até o design visual, garantindo uma presença coesa e impactante em todos os canais.", benefits: ["Maior reconhecimento da marca", "Lealdade do cliente aprimorada", "Mensagens de marca consistentes"], icon: PenTool },
  { slug: "treinamento-corporativo", title: "Treinamento Corporativo", shortDescription: "Capacitando sua força de trabalho para o máximo desempenho.", description: "Nossos programas de treinamento corporativo são projetados para equipar sua equipe com as habilidades e conhecimentos necessários para se destacar. Oferecemos soluções de treinamento personalizadas e adaptadas às suas necessidades específicas.", benefits: ["Desempenho aprimorado dos funcionários", "Colaboração de equipe aprimorada", "Conjuntos de habilidades à prova de futuro"], icon: Users },
  { slug: "design-de-produto", title: "Design de Produto", shortDescription: "Criando produtos centrados no usuário que resolvem problemas do mundo real.", description: "Do conceito inicial ao protótipo final, nossos serviços de design de produto se concentram na criação de produtos intuitivos, eficazes e bonitos. Priorizamos a experiência do usuário para garantir alta adoção e satisfação.", benefits: ["Soluções centradas no usuário", "Tempo de lançamento no mercado mais rápido", "Recursos inovadores do produto"], icon: DraftingCompass },
  { slug: "solucoes-de-negocios", title: "Soluções de Negócios", shortDescription: "Soluções personalizadas para otimizar suas operações.", description: "Desenvolvemos e implementamos soluções de negócios personalizadas que otimizam seus processos, melhoram a eficiência e impulsionam a produtividade. Deixe-nos enfrentar seus desafios operacionais.", benefits: ["Fluxos de trabalho simplificados", "Maior eficiência operacional", "Personalizado para suas necessidades"], icon: Briefcase },
];

export type Post = {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  imageHint: string;
};

export const caseStudies: Post[] = [
  { slug: "reviravolta-gigante-tecnologia", title: "A Reviravolta do Gigante da Tecnologia", author: "Jane Doe", date: "2024-05-15", excerpt: "Como nossa intervenção estratégica ajudou uma empresa de tecnologia em dificuldades a recuperar a liderança de mercado.", content: "Conteúdo completo do estudo de caso sobre a reviravolta do gigante da tecnologia...", image: "case-study-1", imageHint: "office meeting" },
  { slug: "sucesso-escala-startup", title: "História de Sucesso na Escala de uma Startup", author: "John Smith", date: "2024-04-22", excerpt: "De uma startup de garagem a um negócio de milhões de dólares: um estudo de caso em crescimento.", content: "Conteúdo completo do estudo de caso sobre a escala de uma startup...", image: "case-study-2", imageHint: "startup team" },
  { slug: "revitalizacao-marca-varejo", title: "Revitalização de Marca de Varejo", author: "Emily White", date: "2024-03-10", excerpt: "Revitalizando uma marca de varejo legada para o consumidor moderno e digital.", content: "Conteúdo completo do estudo de caso sobre a revitalização de uma marca de varejo...", image: "case-study-3", imageHint: "shopping retail" },
];

export const blogPosts: Post[] = [
  { slug: "futuro-do-trabalho", title: "O Futuro do Trabalho é Híbrido", author: "Admin", date: "2024-06-01", excerpt: "Explorando as tendências e desafios da construção de um modelo de trabalho híbrido de sucesso.", content: "Artigo aprofundado sobre o futuro do trabalho...", image: "blog-1", imageHint: "remote work" },
  { slug: "ia-nos-negocios", title: "Aproveitando a IA para o Crescimento dos Negócios", author: "Admin", date: "2024-05-20", excerpt: "Um guia prático para implementar tecnologias de IA em sua estratégia de negócios.", content: "Artigo aprofundado sobre IA nos negócios...", image: "blog-2", imageHint: "artificial intelligence" },
  { slug: "importancia-da-cultura", title: "Por que a Cultura da Empresa é seu Maior Ativo", author: "Admin", date: "2024-05-05", excerpt: "Construir uma cultura empresarial forte não é apenas uma tendência, é uma necessidade para o sucesso a longo prazo.", content: "Artigo aprofundado sobre a cultura da empresa...", image: "blog-3", imageHint: "team collaboration" },
  { slug: "navegando-volatilidade-mercado", title: "Navegando na Volatilidade do Mercado", author: "Admin", date: "2024-04-18", excerpt: "Estratégias para as empresas permanecerem resilientes e prosperarem durante a incerteza econômica.", content: "Artigo aprofundado sobre a volatilidade do mercado...", image: "blog-4", imageHint: "stock market" },
];
