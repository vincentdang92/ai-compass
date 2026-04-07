"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function HeroSection() {
  return (
    <section className="w-full relative py-20 overflow-hidden flex flex-col items-center text-center">
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10" />
      
      <div className="container px-4">
        <h1 className="font-heading font-extrabold text-5xl md:text-7xl tracking-tighter mb-6 text-foreground">
          Khám phá hệ sinh thái <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#a29bfe]">Công cụ AI</span> tốt nhất
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Tổng hợp, đánh giá và cập nhật liên tục các phần mềm Trí tuệ nhân tạo tăng cường hiệu suất hàng ngày của bạn.
        </p>
        
        <div className="relative max-w-xl mx-auto w-full group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Search className="h-5 w-5" />
          </div>
          <Input 
            type="text" 
            placeholder="Tìm kiếm tool AI (ví dụ: viết bài, vẽ ảnh...)" 
            className="w-full h-14 pl-12 pr-4 rounded-2xl bg-card border-border/50 text-base shadow-sm focus-visible:ring-primary focus-visible:border-primary transition-all duration-300"
          />
        </div>

        <div className="mt-8 flex justify-center gap-4 text-sm text-muted-foreground font-medium">
          <div className="flex items-center gap-1.5"><span className="text-foreground">500+</span> Tools</div>
          <span>•</span>
          <div className="flex items-center gap-1.5"><span className="text-foreground">9</span> Categories</div>
        </div>
      </div>
    </section>
  );
}
