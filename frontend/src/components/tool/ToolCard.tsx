import Link from "next/link";
import { ArrowUp, CornerUpRight, Eye, DollarSign } from "lucide-react";
import { Tool } from "@/types/tool";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/constants/categories";

export function ToolCard({ tool }: { tool: Tool }) {
  const catMeta = CATEGORIES.find(c => c.slug === tool.category);

  return (
    <div className="group relative flex flex-col justify-between bg-card hover:bg-card/80 border border-border rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:border-primary/30">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center overflow-hidden border border-border/50">
            {tool.logoUrl ? (
              <img src={tool.logoUrl} alt={tool.name} className="w-full h-full object-cover" />
            ) : (
              <span className="font-heading font-bold text-xl">{tool.name.charAt(0)}</span>
            )}
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
              {tool.name}
            </h3>
            <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
              <span>{catMeta?.emoji}</span> {catMeta?.label}
            </span>
          </div>
        </div>
        
        {/* Badges */}
        <div className="flex flex-col items-end gap-2">
          {tool.badge === 'trending' && <Badge className="bg-[#ff4d2e]/10 text-[#ff4d2e] hover:bg-[#ff4d2e]/20 border-0 rounded-md">Trending</Badge>}
          {tool.badge === 'hot' && <Badge className="bg-[#f5a623]/10 text-[#f5a623] hover:bg-[#f5a623]/20 border-0 rounded-md">Hot</Badge>}
          {tool.badge === 'new' && <Badge className="bg-[#00c896]/10 text-[#00c896] hover:bg-[#00c896]/20 border-0 rounded-md">New</Badge>}
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
        {tool.tagline}
      </p>

      {/* Pricing badge */}
      <div className="mb-4">
        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md ${
          tool.pricing === "free" ? "bg-[#00c896]/10 text-[#00c896]"
          : tool.pricing === "freemium" ? "bg-[#f5a623]/10 text-[#f5a623]"
          : "bg-[#ff4d2e]/10 text-[#ff4d2e]"
        }`}>
          <DollarSign className="w-3 h-3" />
          {tool.pricingDetail ?? (tool.pricing === "free" ? "Miễn phí" : tool.pricing === "freemium" ? "Freemium" : "Trả phí")}
        </span>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
        <div className="flex items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-1.5 text-xs font-medium bg-secondary px-2.5 py-1 rounded-md transition-colors hover:text-foreground cursor-pointer">
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{tool.upvotes}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium">
            <Eye className="w-3.5 h-3.5" />
            <span>{(tool.viewCount / 1000).toFixed(1)}k</span>
          </div>
        </div>

        <Link
          href={tool.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <CornerUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Invisible link covering card except for the external link button */}
      <Link href={`/tool/${tool.slug}`} className="absolute inset-0 z-0" aria-label={`View details for ${tool.name}`} />
      {/* Make interactive elements sit above the invisible link */}
      <style dangerouslySetInnerHTML={{ __html: `
        .group a:not(.absolute), .group button, .group .cursor-pointer { position: relative; z-index: 10; }
      ` }} />
    </div>
  );
}
