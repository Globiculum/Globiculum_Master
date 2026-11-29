import globiculumLogo from "@/assets/globiculum-logo.png";
import { SUPPORT_EMAIL } from "@/lib/contact";

const LINK = "hover:text-secondary transition-colors";

const Footer = () => {
  return (
    <footer className="bg-primary border-t border-primary-glow py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <img src={globiculumLogo} alt="Globiculum" className="h-10 sm:h-12 w-auto max-w-full object-contain object-left" />
            <p className="text-sm text-primary-foreground/70">
              Seamless curriculum transitions for global learners. Bridging worlds, building futures.
            </p>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Company</h4>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <div><a href="/about" className="hover:text-secondary transition-colors">About Us</a></div>
              <div><a href="#" className="hover:text-secondary transition-colors">Success Stories</a></div>
              <div><a href="#" className="hover:text-secondary transition-colors">Blog</a></div>
              <div><a href={`mailto:${SUPPORT_EMAIL}`} className={LINK}>Contact</a></div>
            </div>
          </div>

          {/* Family Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Family Support</h4>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <div><a href="#faq" className="hover:text-secondary transition-colors">FAQs</a></div>
              <div><span className="opacity-50">Resource Library (Planned)</span></div>
              <div><span className="opacity-50">Support Center (Planned)</span></div>
            </div>
          </div>

          {/* Trust & Safety */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary-foreground">Trust & Safety</h4>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              {/* Google's brand verification checks that the home page links to the Privacy Policy. */}
              <div><a href="/privacy" className={LINK}>Privacy Policy</a></div>
              <div><a href="/terms" className={LINK}>Terms of Service</a></div>
              <div><a href="/privacy#security" className={LINK}>Data Security</a></div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-primary-foreground/70">
            <span>Globiculum © {new Date().getFullYear()}</span>
            <span aria-hidden="true">|</span>
            <a href="/privacy" className={LINK}>Privacy Policy</a>
            <span aria-hidden="true">|</span>
            <a href="/terms" className={LINK}>Terms of Service</a>
            <span aria-hidden="true">|</span>
            <a href={`mailto:${SUPPORT_EMAIL}`} className={LINK}>Contact Us</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
