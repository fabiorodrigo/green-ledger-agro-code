import { Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import AnimatedSection from "@/components/AnimatedSection";
import SEOHead from "@/components/SEOHead";

const ui = {
  pt: {
    seoTitle: "Contato", seoDesc: "Entre em contato com a Green Ledger.",
    badge: "Contato", title: "Fale Conosco", subtitle: "Entre em contato para saber mais sobre nossos programas de certificação ou iniciar o registro do seu projeto.",
    infoTitle: "Informações", portalTitle: "Portal do Cliente", portalDesc: "Já tem um projeto registrado? Acesse a área do cliente para acompanhar o status do seu projeto.", portalBtn: "Acessar Portal",
  },
  en: {
    seoTitle: "Contact", seoDesc: "Get in touch with Green Ledger.",
    badge: "Contact", title: "Contact Us", subtitle: "Get in touch to learn more about our certification programs or start registering your project.",
    infoTitle: "Information", portalTitle: "Client Portal", portalDesc: "Already have a registered project? Access the client area to track your project status.", portalBtn: "Access Portal",
  },
  es: {
    seoTitle: "Contacto", seoDesc: "Póngase en contacto con Green Ledger.",
    badge: "Contacto", title: "Contáctenos", subtitle: "Contáctenos para conocer más sobre nuestros programas de certificación o iniciar el registro de su proyecto.",
    infoTitle: "Información", portalTitle: "Portal del Cliente", portalDesc: "¿Ya tiene un proyecto registrado? Acceda al área del cliente para acompañar el estado de su proyecto.", portalBtn: "Acceder al Portal",
  },
};

const Contact = () => {
  const { locale } = useLanguage();
  const d = ui[locale as keyof typeof ui] || ui.pt;

  return (
    <div className="pt-20">
      <SEOHead title={d.seoTitle} description={d.seoDesc} path="/contato" />

      <section className="gradient-hero text-primary-foreground py-24 md:py-32">
        <div className="container">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-secondary/20 text-accent rounded-full mb-6">{d.badge}</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold max-w-3xl">{d.title}</h1>
          <p className="mt-8 text-primary-foreground/80 max-w-2xl leading-relaxed text-lg">{d.subtitle}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <h2 className="font-heading text-2xl font-bold text-primary mb-6">{d.infoTitle}</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4"><Mail className="w-5 h-5 text-secondary mt-0.5" /><div><p className="font-medium text-sm text-primary">Email</p><p className="text-sm text-muted-foreground">contato@greenledger.com</p></div></div>
                <div className="flex items-start gap-4"><MapPin className="w-5 h-5 text-secondary mt-0.5" /><div><p className="font-medium text-sm text-primary">{locale === "en" ? "Address" : locale === "es" ? "Dirección" : "Endereço"}</p><p className="text-sm text-muted-foreground">São Paulo, SP — Brasil</p></div></div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="p-6 gradient-card rounded-xl border border-border shadow-card">
                <h3 className="font-heading font-semibold text-primary mb-2">{d.portalTitle}</h3>
                <p className="text-sm text-muted-foreground mb-4">{d.portalDesc}</p>
                <a href="https://plataforma.greenledger.eco.br" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">{d.portalBtn}</Button>
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
