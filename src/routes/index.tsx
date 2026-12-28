import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Mail,
  Menu,
  MessageCircle,
  House,
  Phone,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Sun,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Button } from "@/components/ui/button";
import { businessSearch, businessStructuredData } from "@/lib/business-search";
import heroImage from "@/assets/refortec-hero.jpg";
import airImage from "@/assets/service-air.jpg";
import electricImage from "@/assets/service-electric.jpg";
import solarImage from "@/assets/service-solar.jpg";
import logoAsset from "@/assets/refortec-logo-clean.png.asset.json";
import avatarReview1 from "@/assets/avatar-review-1.jpg.asset.json";
import avatarReview2 from "@/assets/avatar-review-2.jpg.asset.json";
import avatarReview3 from "@/assets/avatar-review-3.jpg.asset.json";
import portfolioSolar1 from "@/assets/portfolio-solar-1-enhanced.jpg.asset.json";
import portfolioSolar2 from "@/assets/portfolio-solar-2-enhanced.jpg.asset.json";
import portfolioSolar3 from "@/assets/portfolio-solar-3-enhanced.jpg.asset.json";
import portfolioSolar4 from "@/assets/portfolio-solar-4-enhanced.jpg.asset.json";
import portfolioProject7 from "@/assets/portfolio-project-7.jpg.asset.json";
import portfolioProject8 from "@/assets/portfolio-project-8.jpg.asset.json";
import portfolioProject9 from "@/assets/portfolio-project-9.jpg.asset.json";
import portfolioProject10 from "@/assets/portfolio-project-10.jpg.asset.json";
import portfolioProject11 from "@/assets/portfolio-project-11.jpg.asset.json";
import portfolioProject12 from "@/assets/portfolio-project-12.jpg.asset.json";
import portfolioProject13 from "@/assets/portfolio-project-13.jpg.asset.json";

const whatsappNumber = "5511984006497";

function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const services = [
  {
    id: "ar-condicionado",
    label: "Climatização",
    title: "Ar-condicionado",
    description: "Conforto térmico com atendimento para instalação, cuidado e recuperação do seu equipamento.",
    items: ["Instalação", "Manutenção", "Higienização", "Reparo"],
    image: airImage,
    alt: "Técnico realizando manutenção em ar-condicionado split",
    icon: Snowflake,
    message: "Olá! Gostaria de solicitar um orçamento para serviço de ar-condicionado.",
  },
  {
    id: "eletrica",
    label: "Segurança elétrica",
    title: "Serviços elétricos",
    description: "Soluções elétricas para novas instalações, manutenção e atualização do seu espaço.",
    items: ["Instalações", "Manutenção preventiva", "Reformas", "Projetos"],
    image: electricImage,
    alt: "Eletricista inspecionando um quadro elétrico",
    icon: Zap,
    message: "Olá! Gostaria de solicitar um orçamento para serviço elétrico.",
  },
  {
    id: "energia-solar",
    label: "Energia renovável",
    title: "Energia solar",
    description: "Projetos pensados para cada necessidade, do planejamento ao cuidado contínuo do sistema.",
    items: ["Projetos personalizados", "Instalação", "Manutenção"],
    image: solarImage,
    alt: "Técnico inspecionando painéis de energia solar",
    icon: Sun,
    message: "Olá! Gostaria de solicitar um orçamento para energia solar.",
  },
];

const photoFilters = ["Todos", "Energia solar", "Ar-condicionado", "Manutenção técnica"] as const;
type PhotoFilter = (typeof photoFilters)[number];
type PortfolioPhoto = {
  src: string;
  alt: string;
  category: Exclude<PhotoFilter, "Todos">;
  caption: string;
  w: number;
  h: number;
};

const portfolioPhotos: PortfolioPhoto[] = [
  {
    src: portfolioSolar1.url,
    alt: "Painéis de energia solar instalados sobre telhado de telhas cerâmicas",
    category: "Energia solar",
    caption: "Telhado cerâmico — arranjo em duas frentes sobre as telhas",
    w: 1200,
    h: 896,
  },
  {
    src: portfolioSolar2.url,
    alt: "Duas fileiras de painéis solares sobre telhado cerâmico de uma casa",
    category: "Energia solar",
    caption: "Telhado cerâmico — duas fileiras de módulos em telhado residencial",
    w: 896,
    h: 1200,
  },
  {
    src: portfolioSolar3.url,
    alt: "Painéis solares montados sobre cobertura de fibrocimento com a cidade ao fundo",
    category: "Energia solar",
    caption: "Cobertura de fibrocimento — estrutura de fixação em alumínio",
    w: 1376,
    h: 768,
  },
  {
    src: portfolioSolar4.url,
    alt: "Painéis solares em telhado cerâmico com vista para um bairro residencial",
    category: "Energia solar",
    caption: "Vista dos telhados — telhado cerâmico com vista para o bairro",
    w: 896,
    h: 1200,
  },
  {
    src: portfolioProject7.url,
    alt: "Unidade interna de ar-condicionado instalada acima de duas janelas",
    category: "Ar-condicionado",
    caption: "Ar-condicionado — unidade interna instalada em ambiente residencial",
    w: 960,
    h: 1280,
  },
  {
    src: portfolioProject8.url,
    alt: "Equipe trabalhando em painéis solares sobre telhado de fibrocimento",
    category: "Energia solar",
    caption: "Energia solar — equipe trabalhando em módulos sobre cobertura de fibrocimento",
    w: 1600,
    h: 900,
  },
  {
    src: portfolioProject9.url,
    alt: "Detalhe de placa eletrônica e conexões internas de um equipamento",
    category: "Manutenção técnica",
    caption: "Manutenção técnica — inspeção de componentes e conexões internas",
    w: 720,
    h: 1280,
  },
  {
    src: portfolioProject10.url,
    alt: "Inversor solar instalado na parede com eletrodutos aparentes",
    category: "Energia solar",
    caption: "Energia solar — inversor instalado com condução elétrica organizada",
    w: 900,
    h: 1600,
  },
  {
    src: portfolioProject11.url,
    alt: "Técnicos trabalhando em unidade externa de ar-condicionado",
    category: "Ar-condicionado",
    caption: "Ar-condicionado — atendimento técnico na unidade externa",
    w: 900,
    h: 1600,
  },
  {
    src: portfolioProject12.url,
    alt: "Conjunto de cinco inversores instalados com eletrodutos metálicos",
    category: "Energia solar",
    caption: "Energia solar — conjunto de inversores com infraestrutura elétrica aparente",
    w: 900,
    h: 1600,
  },
  {
    src: portfolioProject13.url,
    alt: "Unidade interna de ar-condicionado instalada em parede clara",
    category: "Ar-condicionado",
    caption: "Ar-condicionado — unidade interna instalada em ambiente interno",
    w: 1600,
    h: 900,
  },
  // Provisório: trocar por ponteiros .asset.json do Lovable antes de publicar.
  {
    src: "/images/WhatsApp%20Image%202026-12-25%20at%2009.20.47.jpeg",
    alt: "Fileiras de painéis solares nos dois lados da cumeeira de um telhado cerâmico",
    category: "Energia solar",
    caption: "Telhado cerâmico — módulos instalados nas duas águas do telhado",
    w: 960,
    h: 1280,
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-25%20at%2009.21.07.jpeg",
    alt: "Painéis solares sobre telhado cerâmico com prédios ao fundo",
    category: "Energia solar",
    caption: "Telhado cerâmico — módulos com vista para a cidade",
    w: 960,
    h: 1280,
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-25%20at%2009.20.56.jpeg",
    alt: "Painéis solares em telhado cerâmico cercado por árvores",
    category: "Energia solar",
    caption: "Telhado cerâmico — módulos em área arborizada",
    w: 720,
    h: 1280,
  },
  {
    src: "/images/WhatsApp%20Image%202026-12-25%20at%2009.20.11.jpeg",
    alt: "Conjunto de painéis solares instalado em solo, em um terreno inclinado",
    category: "Energia solar",
    caption: "Energia solar — estrutura de solo em terreno inclinado",
    w: 1280,
    h: 720,
  },
];

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Simulador", href: "#simulador" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  component: Index,
  head: () => ({
    meta: [
      { title: "REFORTEC | Ar-condicionado, Elétrica e Energia Solar" },
      {
        name: "description",
        content:
          "Instalação, manutenção e projetos de ar-condicionado, elétrica e energia solar. Veja projetos realizados e solicite seu orçamento com a REFORTEC.",
      },
      { property: "og:title", content: "REFORTEC — Ar, Elétrica e Solar" },
      {
        property: "og:description",
        content: "Soluções em climatização, instalações elétricas e energia solar. Fale com a REFORTEC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${businessSearch.url}/` },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${businessSearch.url}/` }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify(businessStructuredData(logoAsset.url)),
    }],
  }),
});

function useActiveSection() {
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(`#${current.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      data-hero-header
      className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:h-20 lg:px-8">
        <a href="#inicio" className="flex min-h-11 items-center gap-3" aria-label="REFORTEC — início">
          {/* Mostra só o símbolo da logo; o nome ao lado fica legível em qualquer tela. */}
          <span className="block h-10 w-[3.4rem] shrink-0 overflow-hidden lg:h-12 lg:w-16">
            <img src={logoAsset.url} alt="" width={962} height={953} className="h-auto w-full" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-bold text-primary lg:text-xl">
              REFOR<span className="text-secondary-strong">TEC</span>
            </span>
            <span className="mt-1 block text-xs font-semibold text-muted-foreground">Ar, Elétrica e Solar</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={`relative flex h-11 items-center px-3 text-sm font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-secondary after:transition-transform ${active === item.href ? "text-primary after:scale-x-100" : "text-foreground/75 after:scale-x-0 hover:text-primary"}`}
            >
              {item.label}
            </a>
          ))}
          <Button asChild size="lg" className="ml-3 h-11 bg-secondary px-5 font-bold text-secondary-foreground hover:bg-secondary/90">
            <a href={whatsappUrl("Olá! Gostaria de solicitar um orçamento com a REFORTEC.")} target="_blank" rel="noreferrer">
              <MessageCircle /> Pedir orçamento
            </a>
          </Button>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="h-11 w-11 lg:hidden [&_svg]:size-6"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-5 py-4 shadow-xl lg:hidden" aria-label="Navegação para celular">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active === item.href ? "true" : undefined}
                className={`rounded-md px-3 py-3 font-semibold ${active === item.href ? "bg-muted text-primary" : "text-foreground hover:bg-muted"}`}
              >
                {item.label}
              </a>
            ))}
            <Button asChild size="lg" className="mt-3 h-12 bg-secondary font-bold text-secondary-foreground hover:bg-secondary/90">
              <a href={whatsappUrl("Olá! Gostaria de solicitar um orçamento com a REFORTEC.")} target="_blank" rel="noreferrer">
                <MessageCircle /> Pedir orçamento
              </a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

function HeroImage() {
  return (
    // Começa abaixo do menu fixo, para ele nunca cobrir o capacete do técnico.
    <div
      data-hero-media
      className="absolute inset-x-0 top-16 h-64 sm:h-96 lg:bottom-0 lg:left-auto lg:top-20 lg:h-auto lg:w-[68%]"
    >
      <img
        src={heroImage}
        alt=""
        width={1600}
        height={1008}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[100%_20%]"
      />
      {/* Funde a foto com o azul: embaixo no celular, à esquerda no desktop. */}
      <div className="absolute inset-x-0 -bottom-px h-1/2 bg-linear-to-t from-primary to-transparent lg:hidden" />
      <div className="absolute inset-y-0 -left-px hidden w-3/5 bg-linear-to-r from-primary via-primary/70 to-transparent lg:block" />
    </div>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative flex items-center overflow-hidden bg-primary lg:min-h-[min(900px,100svh)] lg:pt-20">
      <HeroImage />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-[18.5rem] sm:pt-[26rem] lg:px-8 lg:py-16">
        <div className="max-w-3xl lg:max-w-[38rem]">
          <p data-hero className="mb-5 hidden sm:flex items-center gap-3 text-sm font-bold text-primary-foreground/90">
            <span className="h-0.5 w-8 shrink-0 rounded-full bg-secondary" />
            Técnica que resolve. Energia que transforma.
          </p>
          <h1 data-hero className="text-balance text-[2.1rem] font-bold leading-[1.15] text-primary-foreground sm:text-5xl xl:text-6xl">
            Ar-condicionado, elétrica e energia solar <span className="text-secondary">em um só lugar.</span>
          </h1>
          <p data-hero className="mt-5 max-w-xl text-base leading-7 text-primary-foreground/85 sm:text-lg sm:leading-8">
            Instalação, manutenção e projetos com atendimento direto pelo WhatsApp e orçamento sem compromisso.
          </p>
          <div data-hero className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-13 bg-secondary px-7 text-base font-bold text-secondary-foreground shadow-xl hover:bg-secondary/90">
              <a href={whatsappUrl("Olá! Gostaria de solicitar um orçamento com a REFORTEC.")} target="_blank" rel="noreferrer">
                Solicitar orçamento <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-13 border-primary-foreground/40 bg-primary-foreground/10 px-7 text-base text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground">
              <a href="#servicos">Conhecer serviços <ChevronDown /></a>
            </Button>
          </div>
          <ul data-hero className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {["Atendimento direto", "Orçamento sem compromisso", "Três áreas de atuação"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-semibold text-primary-foreground">
                <CircleCheck className="h-5 w-5 shrink-0 text-secondary" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div data-reveal className="max-w-2xl">
      <p className="mb-2 text-sm font-bold text-secondary-strong">{eyebrow}</p>
      <h2 className="text-balance text-[1.75rem] font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>}
    </div>
  );
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon as ComponentType<{ className?: string }>;
  return (
    <article
      id={service.id}
      className="group grid scroll-mt-24 grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl md:flex md:flex-col"
    >
      <div data-service-media className="relative overflow-hidden bg-muted md:aspect-[4/3]">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          width={1008}
          height={752}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-md bg-secondary text-secondary-foreground shadow-lg md:left-5 md:top-5 md:h-12 md:w-12">
          <Icon className="h-5 w-5 md:h-6 md:w-6" />
        </div>
      </div>
      <div className="p-4 md:px-6 md:pb-0 md:pt-6">
        <p className="text-xs font-bold text-secondary-strong">{service.label}</p>
        <h3 className="mt-1 text-xl font-bold text-foreground md:text-2xl">{service.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground md:text-base md:leading-7">{service.description}</p>
      </div>
      <div className="col-span-2 flex flex-1 flex-col border-t border-border p-4 md:border-0 md:p-6">
        <ul className="mb-4 grid grid-cols-2 gap-x-3 gap-y-2.5 md:mb-6">
          {service.items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm font-semibold text-foreground/85">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary-strong" />
              {item}
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="mt-auto h-11 w-full border-primary/30 font-bold text-primary hover:bg-primary hover:text-primary-foreground">
          <a href={whatsappUrl(service.message)} target="_blank" rel="noreferrer">
            Pedir orçamento <span className="sr-only">para {service.title.toLowerCase()}</span> <ArrowRight />
          </a>
        </Button>
      </div>
    </article>
  );
}

function Services() {
  return (
    <section id="servicos" className="scroll-mt-16 bg-background py-14 sm:py-24 lg:scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle
          eyebrow="Nossos serviços"
          title="Uma solução para cada necessidade"
          description="Escolha o serviço e fale direto com a equipe para receber um orçamento personalizado."
        />
        <div data-reveal-stagger className="mt-8 grid gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {services.map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
      </div>
    </section>
  );
}

const solarPrototypeAssumptions = {
  monthlyGenerationPerKwp: 125,
  panelPowerKwp: 0.55,
  targetCoverage: 0.9,
  energyRate: 0.92,
  pricePerKwp: 4200,
  propertyFactors: {
    residencial: 1,
    comercial: 0.94,
    rural: 1.08,
  },
} as const;

type PropertyType = keyof typeof solarPrototypeAssumptions.propertyFactors;

const propertyOptions: Array<{
  value: PropertyType;
  label: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  { value: "residencial", label: "Residencial", description: "Casa ou condomínio", icon: House },
  { value: "comercial", label: "Comercial", description: "Loja ou empresa", icon: Building2 },
  { value: "rural", label: "Rural", description: "Sítio ou propriedade", icon: Sun },
];

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

function SolarSimulator() {
  const [consumption, setConsumption] = useState(450);
  const [propertyType, setPropertyType] = useState<PropertyType>("residencial");
  const safeConsumption = Math.min(5000, Math.max(100, consumption || 100));
  const targetGeneration = safeConsumption * solarPrototypeAssumptions.targetCoverage;
  const minimumPower = targetGeneration / solarPrototypeAssumptions.monthlyGenerationPerKwp;
  const panelCount = Math.max(1, Math.ceil(minimumPower / solarPrototypeAssumptions.panelPowerKwp));
  const systemPower = panelCount * solarPrototypeAssumptions.panelPowerKwp;
  const estimatedGeneration = Math.round(systemPower * solarPrototypeAssumptions.monthlyGenerationPerKwp);
  const estimatedInvestment = Math.round(
    systemPower *
      solarPrototypeAssumptions.pricePerKwp *
      solarPrototypeAssumptions.propertyFactors[propertyType],
  );
  const monthlySavings = Math.round(
    Math.min(safeConsumption, estimatedGeneration) * solarPrototypeAssumptions.energyRate,
  );
  const propertyLabel = propertyOptions.find((option) => option.value === propertyType)?.label ?? "Residencial";
  const simulationMessage = `Olá! Fiz uma simulação no site da REFORTEC e gostaria de uma análise. Consumo: ${safeConsumption} kWh/mês. Imóvel: ${propertyLabel}. Simulação: ${panelCount} painéis, ${systemPower.toFixed(2).replace(".", ",")} kWp e investimento estimado de ${currencyFormatter.format(estimatedInvestment)}.`;

  return (
    <section id="simulador" className="scroll-mt-16 lg:scroll-mt-20 bg-primary py-14 text-primary-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div data-reveal className="max-w-3xl">
          <p className="mb-2 text-sm font-bold text-secondary">Simulador solar</p>
          <h2 className="text-balance text-[1.75rem] font-bold leading-tight sm:text-4xl lg:text-5xl">Descubra o tamanho aproximado do seu sistema</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-primary-foreground/75 sm:text-lg">
            Informe seu consumo de energia para visualizar uma estimativa inicial de painéis, geração e investimento.
          </p>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-xl border border-primary-foreground/15 sm:mt-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal className="bg-background p-5 text-foreground sm:p-10">
            <div className="flex items-center gap-3 border-b border-border pb-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-secondary text-secondary-foreground">
                <Calculator className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold">Seus dados de consumo</h3>
                <p className="mt-1 text-sm text-muted-foreground">Ajuste os campos para atualizar a simulação.</p>
              </div>
            </div>

            <label htmlFor="monthly-consumption" className="mt-6 block text-sm font-bold text-foreground">
              Consumo mensal de energia
            </label>
            <div className="mt-3 flex h-14 overflow-hidden rounded-md border border-input bg-background focus-within:border-secondary focus-within:ring-2 focus-within:ring-secondary/20">
              <input
                id="monthly-consumption"
                type="number"
                inputMode="numeric"
                min={100}
                max={5000}
                step={10}
                value={consumption || ""}
                onBlur={() => setConsumption(safeConsumption)}
                onChange={(event) => setConsumption(Number(event.target.value))}
                className="min-w-0 flex-1 bg-transparent px-4 text-lg font-bold text-foreground outline-none"
                aria-describedby="consumption-range"
              />
              <span className="grid place-items-center border-l border-border bg-muted px-4 text-sm font-bold text-muted-foreground">kWh/mês</span>
            </div>
            <div className="mt-4">
              <input
                type="range"
                min={100}
                max={5000}
                step={10}
                value={safeConsumption}
                onChange={(event) => setConsumption(Number(event.target.value))}
                className="h-6 w-full cursor-pointer accent-secondary"
                aria-label="Ajustar consumo mensal"
              />
              <div id="consumption-range" className="mt-1 flex justify-between text-xs font-semibold text-muted-foreground">
                <span>100 kWh</span><span>5.000 kWh</span>
              </div>
            </div>

            {/* No celular o resultado completo fica abaixo; o resumo mostra a mudança na hora. */}
            <dl className="mt-5 grid grid-cols-3 gap-2 rounded-lg bg-primary p-4 text-primary-foreground lg:hidden">
              {[
                { label: "Painéis", value: String(panelCount) },
                { label: "Potência", value: `${systemPower.toFixed(1).replace(".", ",")} kWp` },
                { label: "Economia/mês", value: currencyFormatter.format(monthlySavings) },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-primary-foreground/75">{item.label}</dt>
                  <dd className="mt-1 text-base font-bold text-secondary">{item.value}</dd>
                </div>
              ))}
            </dl>

            <fieldset className="mt-7">
              <legend className="text-sm font-bold text-foreground">Tipo de imóvel</legend>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {propertyOptions.map(({ value, label, description, icon: Icon }) => {
                  const selected = propertyType === value;
                  return (
                    <label key={value} className={`cursor-pointer rounded-lg border p-3 transition has-focus-visible:ring-3 has-focus-visible:ring-ring sm:p-4 ${selected ? "border-secondary bg-secondary/10" : "border-border bg-background hover:border-secondary/60"}`}>
                      <input
                        type="radio"
                        name="property-type"
                        value={value}
                        checked={selected}
                        onChange={() => setPropertyType(value)}
                        className="sr-only"
                      />
                      <Icon className={`h-5 w-5 ${selected ? "text-secondary-strong" : "text-muted-foreground"}`} />
                      <span className="mt-2 block text-xs font-bold min-[400px]:text-sm">{label}</span>
                      <span className="mt-1 hidden text-xs text-muted-foreground sm:block">{description}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div data-reveal className="bg-primary-foreground/5 p-5 sm:p-10">
            <div className="flex items-start justify-between gap-6 border-b border-primary-foreground/15 pb-6">
              <div>
                <p className="text-sm font-bold text-secondary">Resultado estimado</p>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl">Sistema sugerido para seu consumo</h3>
              </div>
              <Sun className="h-10 w-10 shrink-0 text-secondary" />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-primary-foreground/15">
              <div className="bg-primary p-4 sm:p-5">
                <p className="text-xs font-semibold text-primary-foreground/75">Potência do sistema</p>
                <p className="mt-2 text-2xl font-bold sm:text-3xl">{systemPower.toFixed(2).replace(".", ",")} <span className="text-base text-secondary">kWp</span></p>
              </div>
              <div className="bg-primary p-4 sm:p-5">
                <p className="text-xs font-semibold text-primary-foreground/75">Quantidade de painéis</p>
                <p className="mt-2 text-2xl font-bold sm:text-3xl">{panelCount} <span className="text-base text-secondary">unidades</span></p>
              </div>
              <div className="bg-primary p-4 sm:p-5">
                <p className="text-xs font-semibold text-primary-foreground/75">Geração mensal</p>
                <p className="mt-2 text-2xl font-bold sm:text-3xl">{estimatedGeneration} <span className="text-base text-secondary">kWh</span></p>
              </div>
              <div className="bg-primary p-4 sm:p-5">
                <p className="text-xs font-semibold text-primary-foreground/75">Economia mensal estimada</p>
                <p className="mt-2 text-2xl font-bold sm:text-3xl">{currencyFormatter.format(monthlySavings)}</p>
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-primary-foreground/10 p-5">
              <p className="text-sm font-bold text-primary-foreground/80">Investimento estimado</p>
              <p className="mt-2 text-3xl font-bold text-secondary sm:text-4xl">{currencyFormatter.format(estimatedInvestment)}</p>
              <p className="mt-2 text-xs leading-5 text-primary-foreground/75">Valor de referência do protótipo. Não representa orçamento comercial.</p>
            </div>

            <Button asChild size="lg" className="mt-7 h-12 w-full bg-secondary font-bold text-secondary-foreground hover:bg-secondary/90">
              <a href={whatsappUrl(simulationMessage)} target="_blank" rel="noreferrer">Solicitar análise personalizada <ArrowRight /></a>
            </Button>
          </div>
        </div>

        <p data-reveal className="mt-5 text-xs leading-5 text-primary-foreground/75">
          Simulação inicial baseada em parâmetros provisórios. A quantidade de painéis, geração, economia e investimento podem variar conforme local, tarifa, telhado, sombreamento, equipamentos e análise técnica.
        </p>
      </div>
    </section>
  );
}

const photosBeforeExpand = 8;

function PhotoGallery({ photos }: { photos: PortfolioPhoto[] }) {
  const [filter, setFilter] = useState<PhotoFilter>("Todos");
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastPhoto = useRef<HTMLButtonElement | null>(null);

  const filtered = filter === "Todos" ? photos : photos.filter((photo) => photo.category === filter);
  const visible = expanded ? filtered : filtered.slice(0, photosBeforeExpand);
  const current = openIndex === null ? null : filtered[openIndex];

  const step = (direction: 1 | -1) =>
    setOpenIndex((value) => (value === null ? value : (value + direction + filtered.length) % filtered.length));

  return (
    <div>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar fotos por serviço">
        {photoFilters.map((option) => {
          const count = option === "Todos" ? photos.length : photos.filter((photo) => photo.category === option).length;
          const selected = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setFilter(option);
                setExpanded(false);
              }}
              className={`h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/50"}`}
            >
              {option} <span className={selected ? "text-primary-foreground/70" : "text-muted-foreground"}>{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {visible.map((photo, photoIndex) => (
          <li key={photo.src}>
            <button
              type="button"
              onClick={(event) => {
                lastPhoto.current = event.currentTarget;
                setOpenIndex(photoIndex);
              }}
              aria-label={`Ampliar foto: ${photo.alt}`}
              className="group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-lg bg-primary/10"
            >
              <img
                src={photo.src}
                alt=""
                width={photo.w}
                height={photo.h}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground via-foreground/60 to-transparent px-3 pb-3 pt-12 text-left text-xs font-bold text-primary-foreground sm:text-sm">
                {photo.category}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {filtered.length > photosBeforeExpand && (
        <div className="mt-6 text-center">
          <Button type="button" variant="outline" className="h-11 px-6 font-bold hover:bg-primary hover:text-primary-foreground" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>
            {expanded ? "Mostrar menos" : `Ver todas as ${filtered.length} fotos`}
          </Button>
        </div>
      )}

      <Dialog.Root open={current !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground" />
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              lastPhoto.current?.focus();
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") step(1);
              if (event.key === "ArrowLeft") step(-1);
            }}
            className="fixed inset-0 z-50 flex flex-col p-4 text-primary-foreground outline-none sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold" aria-live="polite">{(openIndex ?? 0) + 1} de {filtered.length}</span>
              <Dialog.Close className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-primary-foreground/15 hover:bg-primary-foreground/25" aria-label="Fechar foto">
                <X className="h-6 w-6" />
              </Dialog.Close>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center py-4">
              {current && <img src={current.src} alt={current.alt} className="max-h-full max-w-full rounded-lg object-contain" />}
            </div>
            <div className="mx-auto flex w-full max-w-3xl items-center gap-4">
              {filtered.length > 1 && (
                <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}
              <Dialog.Title className="min-w-0 flex-1 text-center font-sans text-sm font-semibold leading-6 sm:text-base">{current?.caption}</Dialog.Title>
              {filtered.length > 1 && (
                <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-16 lg:scroll-mt-20 bg-muted py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div data-reveal className="max-w-2xl">
          <SectionTitle
            eyebrow="Portfólio"
            title="Projetos realizados pela REFORTEC"
            description="Fotos de serviços feitos pela equipe. Toque em uma foto para ampliar."
          />
        </div>

        <div data-reveal className="mt-8">
          <PhotoGallery photos={portfolioPhotos} />
        </div>

        <div data-reveal className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl bg-primary p-6 sm:p-10">
          <div>
            <h3 className="font-display text-xl font-bold text-primary-foreground sm:text-2xl">Precisa de uma solução para o seu espaço?</h3>
            <p className="mt-2 text-sm text-primary-foreground/70">Fale com a equipe e solicite seu orçamento.</p>
          </div>
          <Button asChild size="lg" className="h-12 bg-secondary font-bold text-secondary-foreground hover:bg-secondary/90">
            <a href={whatsappUrl("Olá! Vi o portfólio da REFORTEC e gostaria de solicitar um orçamento.")} target="_blank" rel="noreferrer">Pedir orçamento <ArrowRight /></a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const reviewExamples = [
    {
      name: "Mariana S.",
      avatar: avatarReview1,
      service: "Ar-condicionado",
      comment: "Atendimento claro, serviço organizado e cuidado com o ambiente durante a execução.",
    },
    {
      name: "Carlos M.",
      avatar: avatarReview2,
      service: "Energia solar",
      comment: "A equipe explicou cada etapa do projeto e manteve uma comunicação fácil durante o serviço.",
    },
    {
      name: "Rafael T.",
      avatar: avatarReview3,
      service: "Manutenção técnica",
      comment: "O atendimento foi objetivo e a solução foi apresentada de forma simples e profissional.",
    },
  ];

  return (
    <section id="avaliacoes" className="scroll-mt-16 lg:scroll-mt-20 bg-background py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:items-center">
          <div data-reveal>
            <SectionTitle
              eyebrow="Avaliações"
              title="Sua experiência ajuda a fortalecer nosso trabalho"
              description="Já contou com a REFORTEC? Compartilhe como foi o atendimento e o serviço realizado."
            />
            <Button asChild size="lg" className="mt-8 h-12 bg-secondary font-bold text-secondary-foreground hover:bg-secondary/90">
              <a href={whatsappUrl("Olá! Gostaria de enviar uma avaliação sobre o serviço da REFORTEC.")} target="_blank" rel="noreferrer">
                Enviar minha avaliação <MessageCircle />
              </a>
            </Button>
          </div>

          <div data-reveal className="hidden rounded-xl bg-muted p-8 sm:p-10 lg:block">
            <div className="flex gap-2 text-secondary" aria-label="Cinco estrelas">
              {Array.from({ length: 5 }).map((_, star) => (
                <Star key={star} className="h-6 w-6 fill-current" />
              ))}
            </div>
            <p className="mt-7 font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl">
              Atendimento concluído? Conte o que mais fez diferença para você.
            </p>
            <p className="mt-4 leading-7 text-muted-foreground">
              Sua opinião ajuda outras pessoas a conhecerem o cuidado da REFORTEC em cada projeto.
            </p>
          </div>
        </div>

        <div data-reveal-stagger className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-5 md:px-0">
          {reviewExamples.map((review) => (
            <article key={review.name} className="flex w-[82%] shrink-0 snap-start flex-col rounded-xl border border-border bg-card p-6 shadow-sm md:w-auto">
              <div className="flex gap-1 text-secondary" aria-label="Cinco estrelas">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-6 text-base font-semibold leading-7 text-foreground">“{review.comment}”</p>
              <div className="mt-auto pt-6">
                <p className="border-t border-border pt-4 text-sm font-bold text-secondary-strong">{review.service}</p>
                <div className="mt-4 flex items-center gap-3">
                  <img
                    src={review.avatar.url}
                    alt={`Foto de ${review.name}`}
                    loading="lazy"
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />
                  <p className="text-sm font-bold text-foreground">{review.name}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const features = [
    { icon: Wrench, title: "Soluções completas", text: "Instalação, manutenção, higienização, reparo e projetos em um só contato." },
    { icon: ShieldCheck, title: "Cuidado técnico", text: "Cada serviço parte da necessidade apresentada para chegar à solução adequada." },
    { icon: Sparkles, title: "Atendimento claro", text: "Contato direto para entender a demanda e preparar seu orçamento." },
  ];
  return (
    <section id="sobre" className="scroll-mt-16 lg:scroll-mt-20 bg-primary py-14 text-primary-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-8">
        <div data-reveal>
          <p className="mb-2 text-sm font-bold text-secondary">REFORTEC</p>
          <h2 className="text-balance text-[1.75rem] font-bold leading-tight sm:text-4xl lg:text-5xl">Conforto, segurança e eficiência para o seu espaço.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">A REFORTEC reúne serviços de ar-condicionado, elétrica e energia solar para facilitar sua obra, manutenção ou novo projeto.</p>
          <Button asChild size="lg" className="mt-8 h-12 bg-secondary font-bold text-secondary-foreground hover:bg-secondary/90">
            <a href={whatsappUrl("Olá! Quero conversar sobre uma solução da REFORTEC para o meu espaço.")} target="_blank" rel="noreferrer">Falar com a REFORTEC <MessageCircle /></a>
          </Button>
        </div>
        <div data-reveal-stagger className="grid gap-3 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 rounded-xl bg-primary-foreground/8 p-5 sm:block sm:p-6">
              <div className="grid h-12 w-12 place-items-center rounded-md bg-secondary text-secondary-foreground"><Icon className="h-6 w-6" /></div>
              <div>
                <h3 className="text-lg font-bold sm:mt-5">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-primary-foreground/80">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="scroll-mt-16 lg:scroll-mt-20 bg-muted py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div data-reveal className="grid overflow-hidden rounded-xl bg-background shadow-xl lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 sm:p-12 lg:p-16">
            <SectionTitle eyebrow="Fale conosco" title="Seu próximo projeto começa por uma conversa." description="Conte o que você precisa. O atendimento segue pelo WhatsApp para tornar o orçamento simples e rápido." />
            <Button asChild size="lg" className="mt-8 h-12 bg-secondary font-bold text-secondary-foreground hover:bg-secondary/90">
              <a href={whatsappUrl("Olá! Vim pelo site e gostaria de solicitar um orçamento.")} target="_blank" rel="noreferrer"><MessageCircle /> Conversar no WhatsApp</a>
            </Button>
          </div>
          <div className="bg-primary p-6 text-primary-foreground sm:p-12 lg:p-16">
            <p className="text-sm font-bold text-secondary">Canais de atendimento</p>
            <div className="mt-8 space-y-7">
              <ContactLink icon={MessageCircle} label="WhatsApp" href={whatsappUrl("Olá! Vim pelo site da REFORTEC.")} value="(11) 98400-6497" external />
              <ContactLink icon={Phone} label="Telefone alternativo" href="tel:+5511953297921" value="(11) 95329-7921" />
              <ContactLink icon={Mail} label="E-mail" href={`mailto:${businessSearch.email}`} value={businessSearch.email} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon: Icon, label, href, value, external }: { icon: ComponentType<{ className?: string }>; label: string; href: string; value: string; external?: boolean }) {
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 group">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-primary-foreground/10 text-secondary"><Icon className="h-5 w-5" /></span>
      <span className="min-w-0">
        <span className="block text-xs font-bold text-primary-foreground/75">{label}</span>
        <span className="mt-1 block break-words text-sm font-semibold group-hover:text-secondary sm:text-base">{value}</span>
      </span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-primary pb-28 pt-10 text-primary-foreground md:pb-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-2xl font-bold">REFOR<span className="text-secondary">TEC</span></p>
          <p className="mt-1 text-sm text-primary-foreground/60">Ar, Elétrica e Solar</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 text-sm font-semibold text-primary-foreground/75" aria-label="Navegação do rodapé">
          {navItems.map((item) => <a key={item.href} href={item.href} className="flex h-11 items-center hover:text-secondary">{item.label}</a>)}
        </nav>
        <p className="text-sm text-primary-foreground/75">© 2026 REFORTEC. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

function MobileContactBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Só aparece depois da primeira tela, que já tem o botão de orçamento.
    const update = () => setVisible(window.scrollY > 640);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-border bg-background px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-4px_16px_rgb(0_0_0/0.08)] md:hidden">
      <Button asChild variant="outline" className="h-12 px-5 font-bold text-primary">
        <a href={`tel:${businessSearch.alternativeTelephone}`}><Phone /> Ligar</a>
      </Button>
      <Button asChild className="h-12 flex-1 bg-secondary text-base font-bold text-secondary-foreground hover:bg-secondary/90">
        <a href={whatsappUrl("Olá! Vim pelo site e gostaria de solicitar um orçamento.")} target="_blank" rel="noreferrer">
          <WhatsAppGlyph /> Pedir orçamento
        </a>
      </Button>
    </div>
  );
}

function Index() {
  useEffect(() => {
    // Respeita a preferência de menos movimento do visitante.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Entrada do cabeçalho
      gsap.fromTo(
        "[data-hero-header]",
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
      );

      // Entrada em cascata do conteúdo do hero
      gsap.fromTo(
        "[data-hero]",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.2 },
      );

      // Parallax sutil na imagem de fundo do hero
      gsap.to("[data-hero-media]", {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: "#inicio", start: "top top", end: "bottom top", scrub: true },
      });

      // Revelação por scroll
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      // Entrada em cascata dos itens de um grupo
      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        gsap.fromTo(
          group.children,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          },
        );
      });

      // Aparição das imagens dos cards: revelação lateral com zoom
      gsap.utils.toArray<HTMLElement>("[data-service-media]").forEach((media) => {
        const img = media.querySelector("img");
        gsap.fromTo(
          media,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: media, start: "top 90%", once: true },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.3 },
            {
              scale: 1,
              duration: 1.3,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: { trigger: media, start: "top 90%", once: true },
            },
          );
        }
      });

      // Pulso suave no botão flutuante do WhatsApp
      gsap.to("[data-float-wa]", {
        scale: 1.08,
        duration: 0.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        repeatDelay: 1.4,
      });
    });
    // Filtrar ou expandir as fotos muda a altura da página: recalcula as animações.
    const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh());
    resizeObserver.observe(document.body);
    return () => {
      resizeObserver.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <SolarSimulator />
        <Portfolio />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileContactBar />
      <a data-float-wa className="wa-pulse fixed bottom-5 right-5 z-30 hidden h-14 w-14 place-items-center rounded-full bg-whatsapp md:grid text-whatsapp-foreground shadow-lg shadow-whatsapp/50 transition-[filter] hover:brightness-110 sm:bottom-7 sm:right-7" href={whatsappUrl("Olá! Vim pelo site e gostaria de solicitar um orçamento.")} target="_blank" rel="noreferrer" aria-label="Falar com a REFORTEC no WhatsApp">
        <WhatsAppGlyph className="h-7 w-7" />
      </a>
    </div>
  );
}