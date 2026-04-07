import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
  Tag,
  DollarSign,
  BarChart2,
  Eye,
  Star,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/constants/categories";
import { getAllTools, getToolBySlug } from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllTools().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: tool.name,
    description: tool.tagline,
    openGraph: {
      title: `${tool.name} — AI Compass`,
      description: tool.tagline,
      images: tool.logoUrl ? [tool.logoUrl] : ["/og-default.png"],
    },
  };
}

export default async function ToolDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const catMeta = CATEGORIES.find((c) => c.slug === tool.category);
  const pricingColor =
    tool.pricing === "free"
      ? "text-[#00c896]"
      : tool.pricing === "freemium"
      ? "text-[#f5a623]"
      : "text-[#ff4d2e]";

  return (
    <>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start gap-6 mb-10">
          <div className="w-20 h-20 rounded-2xl bg-secondary border border-border flex items-center justify-center flex-shrink-0">
            {tool.logoUrl ? (
              <img src={tool.logoUrl} alt={tool.name} className="w-full h-full object-cover rounded-2xl" />
            ) : (
              <span className="font-heading font-bold text-3xl">{tool.name.charAt(0)}</span>
            )}
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="font-heading font-extrabold text-3xl text-foreground">{tool.name}</h1>
              {tool.badge === "trending" && (
                <Badge className="bg-[#ff4d2e]/10 text-[#ff4d2e] border-0">Trending</Badge>
              )}
              {tool.badge === "hot" && (
                <Badge className="bg-[#f5a623]/10 text-[#f5a623] border-0">Hot</Badge>
              )}
              {tool.badge === "new" && (
                <Badge className="bg-[#00c896]/10 text-[#00c896] border-0">New</Badge>
              )}
            </div>
            <p className="text-muted-foreground text-lg mb-4">{tool.tagline}</p>

            <div className="flex flex-wrap gap-3">
              <Link href={catMeta ? `/category/${catMeta.slug}` : "#"}>
                <Badge variant="secondary" className="cursor-pointer">
                  {catMeta?.emoji} {catMeta?.label}
                </Badge>
              </Link>
              <Badge variant="outline" className={`text-xs font-semibold ${pricingColor}`}>
                <DollarSign className="w-3 h-3 mr-1" />
                {tool.pricingDetail ?? tool.pricing}
              </Badge>
            </div>
          </div>

          <a
            href={tool.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex-shrink-0 mt-2 sm:mt-0"
          >
            Visit Tool <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { icon: ArrowUp, label: "Upvotes", value: tool.upvotes.toLocaleString() },
            { icon: Eye, label: "Views", value: `${(tool.viewCount / 1000).toFixed(1)}k` },
            { icon: BarChart2, label: "Quality Score", value: `${tool.qualityScore}/100` },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-card border border-border rounded-2xl p-4 flex flex-col items-center text-center"
            >
              <Icon className="w-5 h-5 text-primary mb-1" />
              <span className="font-bold text-xl text-foreground">{value}</span>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>

        {/* Description */}
        <section className="prose prose-invert max-w-none mb-10">
          <h2 className="font-heading text-xl font-bold text-foreground mb-3">Giới thiệu</h2>
          <p className="text-muted-foreground leading-relaxed">{tool.description}</p>
        </section>

        {/* Tags */}
        {tool.tags.length > 0 && (
          <section className="mb-10">
            <h2 className="font-heading text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <Tag className="w-5 h-5 text-primary" /> Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm bg-secondary text-muted-foreground border border-border"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Upvote CTA */}
        <div className="flex items-center gap-4 border-t border-border pt-8">
          <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 gap-2">
            <Star className="w-4 h-4" /> Upvote ({tool.upvotes})
          </Button>
          <span className="text-xs text-muted-foreground">Ủng hộ tool này nếu bạn thấy hữu ích!</span>
        </div>
      </main>
      <Footer />
    </>
  );
}
