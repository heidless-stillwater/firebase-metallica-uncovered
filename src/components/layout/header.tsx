'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Guitar, Menu, Music, Users, Calendar } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'News', icon: Guitar },
  { href: '/discography', label: 'Discography', icon: Music },
  { href: '/tour', label: 'Tour', icon: Calendar },
  { href: '/band', label: 'The Band', icon: Users },
  { href: '/ai-discography', label: 'AI', icon: Bot },
];

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);

  const NavLink = ({ href, label, icon: Icon }: typeof navLinks[0]) => (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        pathname === href
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-card/80 hover:text-foreground"
      )}
      onClick={() => setSheetOpen(false)}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-headline text-lg font-bold tracking-tighter">METALLICA UNCOVERED</span>
        </Link>
        <div className="flex flex-1 items-center justify-end">
          <nav className="hidden items-center space-x-2 md:flex">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[240px]">
              <div className="flex flex-col p-4">
                <Link href="/" className="mb-6 flex items-center" onClick={() => setSheetOpen(false)}>
                  <span className="font-headline text-lg font-bold tracking-tighter">METALLICA UNCOVERED</span>
                </Link>
                <nav className="flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <NavLink key={link.href} {...link} />
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
