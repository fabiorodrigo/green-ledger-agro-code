import { useLanguage } from "@/i18n/LanguageContext";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Download, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import SEOHead from "@/components/SEOHead";

interface FAQ { q: string; a: string; }

interface TariffDoc {
  version: string;
  date: string;
  label: string;
  url: string;
}

const i18n = {
  pt: {
    seoTitle: "Tarifas de Serviço",
    seoDesc: "Consulte a tabela de tarifas dos serviços de certificação da Green Ledger.",
    badge: "Tarifas de Serviço",
    title: "Tarifas de Serviço",
    subtitle: "Conheça os custos associados aos nossos serviços de certificação.",
    transparencyBadge: "Compromisso com a Transparência",
    transparencyTitle: "Tabela de Tarifas",
    transparencyDesc: "A Green Ledger é comprometida com a transparência de seus processos e custos. A tabela detalhará os valores de registro, validação, verificação, emissão de créditos e credenciamento de VVBs.",
    transparencyDesc2: "A tabela oficial está em preparação e será publicada nesta página. Enquanto isso, solicite um orçamento à nossa equipe.",
    downloadLabel: "Acessar Tabela de Tarifas",
    docs: [] as TariffDoc[],
    previousTitle: "Versões Anteriores",
    previousEmpty: "Esta é a primeira versão publicada.",
    faqTitle: "Perguntas Frequentes",
    ctaTitle: "Precisa de um orçamento personalizado?",
    ctaDesc: "Entre em contato com nossa equipe comercial para um orçamento sob medida para o seu projeto.",
    ctaBtn: "Solicitar Orçamento",
    faqs: [] as FAQ[],
  },
  en: {
    seoTitle: "Service Fees",
    seoDesc: "View the fee schedule for Green Ledger's certification services.",
    badge: "Service Fees",
    title: "Service Fees",
    subtitle: "Learn about the costs associated with our certification services.",
    transparencyBadge: "Commitment to Transparency",
    transparencyTitle: "Fee Schedule",
    transparencyDesc: "Green Ledger is committed to transparency in its processes and costs. The schedule will detail the fees for registration, validation, verification, credit issuance and VVB accreditation.",
    transparencyDesc2: "The official fee schedule is in preparation and will be published on this page. In the meantime, request a quote from our team.",
    downloadLabel: "Access Fee Schedule",
    docs: [] as TariffDoc[],
    previousTitle: "Previous Versions",
    previousEmpty: "This is the first published version.",
    faqTitle: "Frequently Asked Questions",
    ctaTitle: "Need a custom quote?",
    ctaDesc: "Contact our team for a tailored quote for your project.",
    ctaBtn: "Request Quote",
    faqs: [] as FAQ[],
  },
  es: {
    seoTitle: "Tarifas de Servicio",
    seoDesc: "Consulte la tabla de tarifas de los servicios de certificación de Green Ledger.",
    badge: "Tarifas de Servicio",
    title: "Tarifas de Servicio",
    subtitle: "Conozca los costos asociados a nuestros servicios de certificación.",
    transparencyBadge: "Compromiso con la Transparencia",
    transparencyTitle: "Tabla de Tarifas",
    transparencyDesc: "Green Ledger está comprometida con la transparencia de sus procesos y costos. La tabla detallará los valores de registro, validación, verificación, emisión de créditos y acreditación de VVBs.",
    transparencyDesc2: "La tabla oficial está en preparación y se publicará en esta página. Mientras tanto, solicite un presupuesto a nuestro equipo.",
    downloadLabel: "Acceder a Tabla de Tarifas",
    docs: [] as TariffDoc[],
    previousTitle: "Versiones Anteriores",
    previousEmpty: "Esta es la primera versión publicada.",
    faqTitle: "Preguntas Frecuentes",
    ctaTitle: "¿Necesita un presupuesto personalizado?",
    ctaDesc: "Contáctenos para un presupuesto a medida para su proyecto.",
    ctaBtn: "Solicitar Presupuesto",
    faqs: [] as FAQ[],
  },
};

const Tarifas = () => {
  const { locale } = useLanguage();
  const d = i18n[locale as keyof typeof i18n] || i18n.pt;

  return (
    <div className="pt-20">
      <SEOHead title={d.seoTitle} description={d.seoDesc} path="/tarifas" />

      {/* Hero */}
      <section className="gradient-hero text-primary-foreground py-24 md:py-32">
        <div className="container">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-secondary/20 text-accent rounded-full mb-6">{d.badge}</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold max-w-3xl">{d.title}</h1>
          <p className="mt-8 text-primary-foreground/80 max-w-2xl leading-relaxed text-lg">{d.subtitle}</p>
        </div>
      </section>

      {/* Transparency + PDF Download */}
      <section className="py-20 md:py-28">
        <div className="container max-w-3xl">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary mb-4">{d.transparencyBadge}</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">{d.transparencyTitle}</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{d.transparencyDesc}</p>
              <p className="text-muted-foreground leading-relaxed">{d.transparencyDesc2}</p>
            </div>
          </AnimatedSection>

          {/* Current version download */}
          <AnimatedSection delay={0.1}>
            <div className="space-y-4">
              {d.docs.map((doc) => (
                <a
                  key={doc.version}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 border border-border rounded-xl bg-card hover:shadow-card hover:border-secondary/40 transition-all group"
                >
                  <div className="w-14 h-14 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                    <FileText className="w-7 h-7 text-secondary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-semibold text-primary group-hover:text-secondary transition-colors">{doc.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{doc.date} — {doc.version}</p>
                  </div>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-secondary transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Previous versions */}
          {d.docs.length > 0 && (
          <AnimatedSection delay={0.15}>
            <div className="mt-10 pt-8 border-t border-border">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">{d.previousTitle}</h3>
              <p className="text-sm text-muted-foreground italic">{d.previousEmpty}</p>
            </div>
          </AnimatedSection>
          )}
        </div>
      </section>

      {/* FAQ */}
      {d.faqs.length > 0 && (
      <section className="py-16 bg-muted/20">
        <div className="container max-w-3xl">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-8">
              <HelpCircle className="w-6 h-6 text-secondary" />
              <h2 className="font-heading text-2xl font-bold text-primary">{d.faqTitle}</h2>
            </div>
          </AnimatedSection>
          <div className="space-y-4">
            {d.faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <details className="group border border-border rounded-lg bg-card">
                  <summary className="cursor-pointer p-5 font-heading font-medium text-primary flex items-center justify-between text-sm">
                    {faq.q}
                    <span className="text-secondary transition-transform group-open:rotate-45 text-xl ml-4 shrink-0">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
                </details>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* CTA */}
      <section className="py-16">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="font-heading text-2xl font-bold text-primary mb-4">{d.ctaTitle}</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">{d.ctaDesc}</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contato">
                <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">{d.ctaBtn} <ArrowRight className="w-4 h-4" /></Button>
              </Link>
              <a href="https://plataforma.greenledger.eco.br" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  {locale === "en" ? "Access Platform" : locale === "es" ? "Acceder a la Plataforma" : "Acessar Plataforma"} <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Tarifas;
