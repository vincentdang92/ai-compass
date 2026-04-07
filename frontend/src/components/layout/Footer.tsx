import Link from 'next/link';
import { Compass } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-border mt-auto bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Compass className="w-6 h-6 text-primary" />
              <span className="font-heading font-bold text-xl text-foreground">AI Compass</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              Trang tổng hợp & phân loại AI tools chất lượng cao cho cộng đồng Việt Nam. Định hướng giải pháp đúng nhu cầu của bạn.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Lối tắt</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-foreground">Trang chủ</Link></li>
              <li><Link href="/categories" className="text-sm text-muted-foreground hover:text-foreground">Danh mục</Link></li>
              <li><Link href="/submit" className="text-sm text-muted-foreground hover:text-foreground">Gửi Tool mới</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">Về dự án</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Bản quyền</h4>
            <p className="text-sm text-muted-foreground">© 2026 AI Compass.<br/>All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
