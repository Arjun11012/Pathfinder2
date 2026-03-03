import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-muted/20 mt-20">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-6 rounded bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center">
                <span className="text-white font-bold text-xs">P</span>
              </div>
              <span className="font-semibold text-lg">PsychoAssess</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Discover your true potential through scientifically-backed psychometric evaluations and find the career path that aligns with your unique strengths and personality.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Assessment</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">How it works</Link></li>
              <li><Link href="/instructions" className="hover:text-foreground transition-colors">Take assessment</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link href="/instructions" className="hover:text-foreground transition-colors">Get started</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PsychoAssess. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
