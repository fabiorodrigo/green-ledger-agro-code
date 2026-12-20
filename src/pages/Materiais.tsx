import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { FileText, Download, Video, BookOpen, Newspaper, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import AnimatedSection from "@/components/AnimatedSection";
import SEOHead from "@/components/SEOHead";

type MatType = "PDF" | "Vídeo" | "Artigo" | "Infográfico" | "Webinar";

interface Material {
  title: Record<string, string>;
  description: Record<string, string>;
  type: MatType;
  category: Record<string, string>;
  date: string;
}

const typeIcons: Record<MatType, typeof FileText> = { PDF: FileText, Vídeo: Video, Artigo: Newspaper, Infográfico: BookOpen, Webinar: Video };

const materials: Material[] = [
];

const ui = {
  pt: { seoTitle: "Central de Materiais", seoDesc: "Guias, webinars, artigos técnicos e materiais educativos.", search: "Buscar materiais...", all: "Todos", empty: "Os materiais estão em preparação e serão publicados nesta página." },
  en: { seoTitle: "Resource Center", seoDesc: "Guides, webinars, technical articles and educational materials.", search: "Search materials...", all: "All", empty: "The materials are in preparation and will be published on this page." },
  es: { seoTitle: "Centro de Materiales", seoDesc: "Guías, webinars, artículos técnicos y materiales educativos.", search: "Buscar materiales...", all: "Todos", empty: "Los materiales están en preparación y se publicarán en esta página." },
};

const Materiais = () => {
  const { t, locale } = useLanguage();
  const lang = locale as "pt" | "en" | "es";
  const u = ui[lang] || ui.pt;
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = [...new Set(materials.map((m) => m.category[lang] || m.category.pt))];

  const filtered = materials.filter((m) => {
    const title = m.title[lang] || m.title.pt;
    const desc = m.description[lang] || m.description.pt;
    const cat = m.category[lang] || m.category.pt;
    const matchSearch = !search || title.toLowerCase().includes(search.toLowerCase()) || desc.toLowerCase().includes(search.toLowerCase());
    const matchCat = !activeCategory || cat === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="pt-20">
      <SEOHead title={u.seoTitle} description={u.seoDesc} path="/materiais" />

      <section className="gradient-hero text-primary-foreground py-24 md:py-32">
        <div className="container">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-secondary/20 text-accent rounded-full mb-6">{t("page.materiais.title")}</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold max-w-3xl">{t("page.materiais.title")}</h1>
          <p className="mt-8 text-primary-foreground/80 max-w-2xl leading-relaxed text-lg">{t("page.materiais.subtitle")}</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container max-w-5xl">
          {materials.length > 0 && (
          <div className="mb-10 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder={u.search} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setActiveCategory(null)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${!activeCategory ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{u.all}</button>
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(activeCategory === cat ? null : cat)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${activeCategory === cat ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{cat}</button>
              ))}
            </div>
          </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((m, i) => {
              const Icon = typeIcons[m.type];
              return (
                <AnimatedSection key={m.title.pt} delay={i * 0.04}>
                  <div className="bg-card border border-border rounded-xl p-6 hover:shadow-card transition-shadow h-full flex flex-col cursor-pointer">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-5 h-5 text-secondary" />
                      <span className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground">{m.type}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{m.date}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-primary text-sm mb-2 flex-1">{m.title[lang] || m.title.pt}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">{m.description[lang] || m.description.pt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-0.5 bg-secondary/10 text-secondary rounded-full">{m.category[lang] || m.category.pt}</span>
                      <Download className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">{u.empty}</p>}
        </div>
      </section>
    </div>
  );
};

export default Materiais;
