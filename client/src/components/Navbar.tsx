import { Link, useLocation } from "wouter";

export function Navbar() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-8 flex h-16 items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-80">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-lg leading-none">P</span>
            </div>
            <span className="font-semibold text-xl tracking-tight hidden sm:inline-block">PsychoAssess</span>
          </div>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/">
            <span className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>Home</span>
          </Link>
          <Link href="/instructions">
            <span className="text-sm font-medium text-white bg-primary px-4 py-2 rounded-full shadow-sm hover:bg-primary/90 transition-all cursor-pointer">
              Take Assessment
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
