import { Link, useLocation } from "wouter";

export function Navbar() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 md:px-8 flex h-20 items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer transition-opacity hover:opacity-80">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-orange-500/20">
              <span className="text-white font-bold text-xl leading-none">P</span>
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:inline-block">PsychoAssess</span>
          </div>
        </Link>
        <nav className="flex items-center gap-8">
          <Link href="/">
            <span className={`text-sm font-semibold transition-colors hover:text-primary cursor-pointer ${location === '/' ? 'text-foreground' : 'text-muted-foreground'}`}>Home</span>
          </Link>
          <Link href="/instructions">
            <span className="text-sm font-bold text-white bg-primary px-6 py-2.5 rounded-full shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all cursor-pointer">
              Take Assessment
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
