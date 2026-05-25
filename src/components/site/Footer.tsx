import logo from "@/assets/peak-logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid gap-10 md:grid-cols-12 items-start">
        <div className="md:col-span-5">
          <span className="inline-flex items-center">
            <img
              src={logo}
              alt="The Peak Agency"
              width={200}
              height={60}
              className="h-11 w-auto object-contain [filter:brightness(0)_saturate(100%)_invert(78%)_sepia(38%)_saturate(420%)_hue-rotate(2deg)_brightness(95%)_contrast(92%)]"
            />
          </span>
          <p className="mt-5 max-w-sm text-sm text-muted-foreground leading-relaxed">
            The Peak Agency helps ambitious brands grow with Shopify, AI websites,
            branding, and modern marketing.
          </p>
        </div>

        <div className="md:col-span-4 md:col-start-7">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Navigate</div>
          <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#work" className="hover:text-foreground transition-colors">Work</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Reach us</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="mailto:thepeakagency5@gmail.com" className="hover:text-foreground">thepeakagency5@gmail.com</a></li>
            <li><a href="https://wa.me/2347040691847" className="hover:text-foreground">WhatsApp</a></li>
            <li><a href="https://instagram.com" className="hover:text-foreground">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <div>© {new Date().getFullYear()} The Peak Agency. All rights reserved.</div>
        <div>Designed & built with care</div>
      </div>
    </footer>
  );
}
