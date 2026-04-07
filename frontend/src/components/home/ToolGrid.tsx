import { Tool } from "@/types/tool";
import { ToolCard } from "@/components/tool/ToolCard";

export function ToolGrid({ tools }: { tools: Tool[] }) {
  if (tools.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-muted-foreground mb-4">Không tìm thấy công cụ nào phù hợp.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-8">
      {tools.map((tool) => (
        <ToolCard key={tool._id} tool={tool} />
      ))}
    </div>
  );
}
