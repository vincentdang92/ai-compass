import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ToolGrid } from "@/components/home/ToolGrid";
import { CATEGORIES } from "@/constants/categories";
import { getToolsByCategory } from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.emoji} ${cat.label} AI Tools`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  const tools = getToolsByCategory(slug);

  return (
    <>
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{cat.emoji}</span>
            <h1 className="font-heading font-bold text-4xl text-foreground">{cat.label}</h1>
          </div>
          <p className="text-muted-foreground max-w-2xl">{cat.description}</p>
          <p className="text-sm text-muted-foreground mt-2">
            <span className="text-foreground font-semibold">{tools.length}</span> công cụ
          </p>
        </div>
        <ToolGrid tools={tools} />
      </main>
      <Footer />
    </>
  );
}
