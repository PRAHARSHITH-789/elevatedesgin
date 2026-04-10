import Link from "next/link";
import { Mail, Globe, MessageSquare, Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-primary block mb-2">
              Elevate<span className="text-foreground">Design</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Crafting beautiful, functional digital experiences for modern brands.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <div className="flex space-x-6 mb-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Contact via Mail</span>
                <Mail size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Visit Website</span>
                <Globe size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Message Us</span>
                <MessageSquare size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span className="sr-only">Our Work</span>
                <Briefcase size={20} />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} ElevateDesign Agency. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
