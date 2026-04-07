"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CATEGORIES } from "@/constants/categories";
import { cn } from "@/lib/utils";

function FilterBarInner() {
  const router = useRouter();
  const params = useSearchParams();
  const currentCategory = params.get("category") ?? "all";
  const currentPricing = params.get("pricing") ?? "all";

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value === "all") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    router.push(`/?${next.toString()}`);
  }

  return (
    <div className="w-full border-y border-border/40 bg-card/30 backdrop-blur-sm sticky top-16 z-40">
      <div className="container mx-auto px-4 py-3 space-y-3">
        {/* Category row */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
          <button
            onClick={() => setFilter("category", "all")}
            className={cn(
              "whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border",
              currentCategory === "all"
                ? "bg-primary/10 text-primary border-primary/30"
                : "text-muted-foreground border-transparent hover:bg-secondary hover:text-foreground"
            )}
          >
            🔥 Tất cả
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setFilter("category", cat.slug)}
              className={cn(
                "whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border",
                currentCategory === cat.slug
                  ? "bg-primary/10 text-primary border-primary/30"
                  : "text-muted-foreground border-transparent hover:bg-secondary hover:text-foreground"
              )}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Pricing row */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground mr-1">Giá:</span>
          {[
            { value: "all", label: "Tất cả" },
            { value: "free", label: "Miễn phí" },
            { value: "freemium", label: "Freemium" },
            { value: "paid", label: "Trả phí" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter("pricing", opt.value)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 border",
                currentPricing === opt.value
                  ? "bg-secondary text-foreground border-border"
                  : "text-muted-foreground border-transparent hover:bg-secondary/60"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FilterBar() {
  return (
    <Suspense fallback={<div className="h-[88px] border-y border-border/40 bg-card/30" />}>
      <FilterBarInner />
    </Suspense>
  );
}
