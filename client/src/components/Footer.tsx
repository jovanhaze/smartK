import { Link } from "wouter";
import logoWebp from "@/assets/smartklix-logo.webp";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <img 
                src={logoWebp} 
                alt="Smart Klix" 
                className="w-[180px] h-auto" 
                data-testid="img-footer-logo"
              />
            </div>
            <p className="text-primary-foreground/80">Launch. Automate. Grow.</p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-footer-services">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-footer-about">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-footer-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold mb-4">Connect</h4>
            <p className="text-primary-foreground/80">info@smartklix.com</p>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Smart Klix. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
