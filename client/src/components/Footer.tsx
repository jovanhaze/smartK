import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-sidebar-primary rounded-md flex items-center justify-center">
                <span className="text-primary font-heading font-bold text-lg">SK</span>
              </div>
              <span className="font-heading font-bold text-xl">Smart Klix</span>
            </div>
            <p className="text-primary-foreground/80">Launch. Automate. Grow.</p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services">
                  <a className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-footer-services">
                    Services
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-footer-about">
                    About
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-footer-contact">
                    Contact
                  </a>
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
