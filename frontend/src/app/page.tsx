import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FilterBar } from "@/components/home/FilterBar";
import { ToolGrid } from "@/components/home/ToolGrid";
import { getAllTools } from "@/lib/data";
import type { ToolCategory } from "@/types/tool";

export const metadata: Metadata = {
  title: "AI Compass — Khám phá AI tools tốt nhất",
  description:
    "Tổng hợp và phân loại AI tools chất lượng cao, cập nhật liên tục từ cộng đồng Việt Nam và quốc tế.",
};

// In Phase 2, replace with: export const revalidate = 3600;

interface PageProps {
  searchParams: Promise<{ category?: string; pricing?: string; q?: string }>;
}

export default async function Home({ searchParams }: PageProps) {
  const { category, pricing, q } = await searchParams;

  let tools = getAllTools();

  // Filter by category
  if (category && category !== "all") {
    tools = tools.filter((t) => t.category === (category as ToolCategory));
  }

  // Filter by pricing
  if (pricing && pricing !== "all") {
    tools = tools.filter((t) => t.pricing === pricing);
  }

  // Search filter (basic client-side for now)
  if (q) {
    const query = q.toLowerCase();
    tools = tools.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.tagline.toLowerCase().includes(query) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection />
        <FilterBar />
        <section className="container mx-auto px-4 pb-20">
          {tools.length === 0 && (
            <div className="py-16 text-center text-muted-foreground">
              Không tìm thấy công cụ phù hợp.{" "}
              <a href="/" className="text-primary underline">Xem tất cả</a>
            </div>
          )}
          <ToolGrid tools={tools} />
        </section>
      </main>
      <Footer />
    </>
  );
}
