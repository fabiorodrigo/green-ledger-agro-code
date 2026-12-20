import { Link } from "react-router-dom";
import { ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import DocumentTable from "@/components/DocumentTable";
import SEOHead from "@/components/SEOHead";
import { allPrograms, commonDocuments } from "@/data/programsData";
import { useLanguage } from "@/i18n/LanguageContext";

// Same list as the Programs page, but only what already has a file.
const groups = [
  {
    title: { pt: "Documentos Comuns", en: "Common Documents", es: "Documentos Comunes" },
    documents: commonDocuments.flatMap((s) => s.documents),
  },
  ...allPrograms.map((p) => ({
    title: p.title,
    documents: [p.coreDocument, ...p.sections.flatMap((s) => s.documents)],
  })),
]
  .map((g) => ({ ...g, documents: g.documents.filter((d) => d.linkPt || d.linkEn) }))
  .filter((g) => g.documents.length > 0);

const Documentation = () => {
  const { t, tr, locale } = useLanguage();

  return (
    <div className="pt-20">
      <SEOHead title={t("doc.hero.title")} description={t("doc.hero.desc")} path="/documentacao" />

      <section className="gradient-hero text-primary-foreground py-24 md:py-32">
        <div className="container">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-secondary/20 text-accent rounded-full mb-6">
            {t("doc.hero.tag")}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold max-w-3xl">{t("doc.hero.title")}</h1>
          <p className="mt-8 text-primary-foreground/80 max-w-2xl leading-relaxed text-lg">{t("doc.hero.desc")}</p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-5xl space-y-12">
          {groups.map((group) => (
            <AnimatedSection key={group.title.pt}>
              <h2 className="font-heading text-2xl font-bold text-primary mb-6">{group.title[locale]}</h2>
              <DocumentTable documents={group.documents} lang={locale} />
            </AnimatedSection>
          ))}

          {groups.length === 0 && (
            <div className="text-center">
              <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground max-w-xl mx-auto">{t("doc.empty")}</p>
            </div>
          )}

          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild variant="outline" className="gap-2">
              <Link to="/metodologias">
                {tr("Ver Metodologias", "View Methodologies", "Ver Metodologías")} <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/programas">
                {tr("Ver Programas", "View Programs", "Ver Programas")} <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Documentation;
