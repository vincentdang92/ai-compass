"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES } from "@/constants/categories";

export default function SubmitForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulated delay — will call POST /tools/submit in Phase 2
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <CheckCircle className="w-16 h-16 text-[#00c896] mb-4" />
        <h2 className="font-heading font-bold text-2xl text-foreground mb-2">Đã nhận được!</h2>
        <p className="text-muted-foreground mb-6 max-w-sm">
          Cảm ơn bạn đã đóng góp. Tool của bạn sẽ được kiểm duyệt trong vòng 24h.
        </p>
        <Link href="/">
          <Button variant="outline" className="border-primary/30 text-primary">Về trang chủ</Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground" htmlFor="name">
            Tên công cụ <span className="text-[#ff4d2e]">*</span>
          </label>
          <Input id="name" name="name" placeholder="Ví dụ: ChatGPT, Midjourney..." required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground" htmlFor="link">
            Website chính thức <span className="text-[#ff4d2e]">*</span>
          </label>
          <Input id="link" name="link" type="url" placeholder="https://..." required />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground" htmlFor="tagline">
          Mô tả ngắn (1 dòng) <span className="text-[#ff4d2e]">*</span>
        </label>
        <Input
          id="tagline"
          name="tagline"
          placeholder="Ví dụ: Trợ lý AI viết code thông minh nhất..."
          maxLength={120}
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground" htmlFor="description">
          Mô tả chi tiết
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Viết mô tả đầy đủ về công cụ này..."
          rows={4}
          className="w-full rounded-xl border border-border bg-card text-foreground px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground" htmlFor="category">
            Danh mục <span className="text-[#ff4d2e]">*</span>
          </label>
          <select
            id="category"
            name="category"
            required
            className="w-full h-10 rounded-xl border border-border bg-card text-foreground px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Chọn danh mục...</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.emoji} {cat.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground" htmlFor="pricing">
            Giá <span className="text-[#ff4d2e]">*</span>
          </label>
          <select
            id="pricing"
            name="pricing"
            required
            className="w-full h-10 rounded-xl border border-border bg-card text-foreground px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Chọn loại giá...</option>
            <option value="free">Miễn phí</option>
            <option value="freemium">Freemium</option>
            <option value="paid">Trả phí</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground" htmlFor="email">
          Email của bạn (tùy chọn)
        </label>
        <Input id="email" name="email" type="email" placeholder="youremail@example.com" />
        <p className="text-xs text-muted-foreground">Chúng tôi sẽ thông báo khi tool được duyệt.</p>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 gap-2"
      >
        {loading ? "Đang gửi..." : (<><Send className="w-4 h-4" /> Gửi công cụ</>)}
      </Button>
    </form>
  );
}
