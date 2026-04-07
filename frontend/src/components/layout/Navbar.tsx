import Link from 'next/link';
import { Compass, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary">
            <Compass className="w-5 h-5" />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-foreground">
            AI Compass
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Khám phá
          </Link>
          <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Giới thiệu
          </Link>
          <Link href="/submit" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Submit Tool
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            Đăng nhập
          </Button>
        </div>
      </div>
    </header>
  );
}
