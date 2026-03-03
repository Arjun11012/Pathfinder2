import { Link } from "wouter";

export function Navbar() {
  return (
    <header className="w-full bg-[#FAFAFA] py-6">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-80">
              <div className="bg-foreground text-background p-1.5 rounded-lg flex items-center justify-center">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
                  <path d="M12 20h9"/>
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
                </svg>
              </div>
              <span className="font-bold text-xl tracking-tight hidden sm:inline-block">WriteAI</span>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/">
              <span className="text-sm font-medium text-foreground hover:text-foreground/70 cursor-pointer transition-colors">Features</span>
            </Link>
            <Link href="/">
              <span className="text-sm font-medium text-foreground hover:text-foreground/70 cursor-pointer transition-colors">How it Works</span>
            </Link>
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-foreground hover:text-foreground/70 transition-colors">
            Log in
          </button>
          <button className="inline-flex items-center justify-center text-sm font-medium transition-colors bg-foreground text-background hover:bg-foreground/90 h-10 px-6 rounded-full">
            Start Free Trial
          </button>
        </div>
      </div>
    </header>
  );
}
