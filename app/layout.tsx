import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "UrbanMuse | Luxury Minimalist Fashion",
    template: "%s | UrbanMuse"
  },
  description: "Premium dark minimal fashion brand built with Shopify Headless.",
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} dark`}>
      <body className="antialiased font-sans bg-background text-foreground min-h-screen flex flex-col selection:bg-accent selection:text-background font-inter">
        {/* Scrolling Announcement Bar */}
        <div className="fixed top-0 w-full z-[60] bg-accent/90 backdrop-blur-sm overflow-hidden">
          <div className="animate-marquee whitespace-nowrap py-2">
            <span className="inline-block text-background text-[11px] font-sans uppercase tracking-[0.25em] mx-8">Free Shipping on Orders Over $200</span>
            <span className="inline-block text-background/60 text-[11px]">◆</span>
            <span className="inline-block text-background text-[11px] font-sans uppercase tracking-[0.25em] mx-8">New Collection — Spring/Summer 2026</span>
            <span className="inline-block text-background/60 text-[11px]">◆</span>
            <span className="inline-block text-background text-[11px] font-sans uppercase tracking-[0.25em] mx-8">Complimentary Returns Within 14 Days</span>
            <span className="inline-block text-background/60 text-[11px]">◆</span>
            <span className="inline-block text-background text-[11px] font-sans uppercase tracking-[0.25em] mx-8">Free Shipping on Orders Over $200</span>
            <span className="inline-block text-background/60 text-[11px]">◆</span>
            <span className="inline-block text-background text-[11px] font-sans uppercase tracking-[0.25em] mx-8">New Collection — Spring/Summer 2026</span>
            <span className="inline-block text-background/60 text-[11px]">◆</span>
            <span className="inline-block text-background text-[11px] font-sans uppercase tracking-[0.25em] mx-8">Complimentary Returns Within 14 Days</span>
          </div>
        </div>

        <header className="fixed top-8 w-full z-50 flex justify-between items-center p-6 md:px-12 mix-blend-difference text-white pointer-events-none">
          <a href="/" className="font-playfair text-2xl font-bold tracking-tighter uppercase pointer-events-auto cursor-pointer">UrbanMuse</a>
          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest pointer-events-auto">
            <a href="/collections/all" className="hover:text-accent transition-colors">Shop</a>
            <a href="/search" className="hover:text-accent transition-colors">Search</a>
            <a href="/cart" className="hover:text-accent transition-colors">Cart</a>
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        {/* Premium Footer */}
        <footer className="border-t border-foreground/10 bg-background">
          {/* Newsletter Bar */}
          <div className="border-b border-foreground/10 py-12 px-4 md:px-12">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div>
                <h3 className="font-playfair text-2xl font-bold tracking-tight mb-2">Join the UrbanMuse world</h3>
                <p className="text-sm text-foreground/50 font-sans tracking-wide">Subscribe for exclusive access, new arrivals & insider stories.</p>
              </div>
              <form className="flex w-full md:w-auto gap-0">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-transparent border border-foreground/20 border-r-0 px-6 py-3 text-sm font-sans tracking-wide text-foreground placeholder-foreground/30 focus:outline-none focus:border-accent w-full md:w-80"
                />
                <button type="submit" className="bg-accent text-background px-8 py-3 text-sm font-sans uppercase tracking-widest hover:bg-foreground transition-colors shrink-0">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Footer Grid */}
          <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-playfair text-xl font-bold tracking-tighter uppercase mb-6">UrbanMuse</h4>
              <p className="text-sm text-foreground/50 font-sans leading-relaxed mb-6">
                Minimalist luxury fashion. Designed for the modern individual who values elegance, quality, and conscious style.
              </p>
              {/* Social Icons */}
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 border border-foreground/20 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-background transition-all duration-300 group">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter" className="w-10 h-10 border border-foreground/20 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-background transition-all duration-300 group">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="w-10 h-10 border border-foreground/20 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-background transition-all duration-300 group">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12a4 4 0 1 1 8 0c0 2.5-1.5 5-4 5s-2.5-1-2.5-1l-1 4" /><circle cx="12" cy="12" r="10" /></svg>
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-10 h-10 border border-foreground/20 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-background transition-all duration-300 group">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.35 6.33 6.34 6.34 0 0 0 6.34-6.34V9.15a8.16 8.16 0 0 0 3.75.92V6.69z" /></svg>
                </a>
              </div>
            </div>

            {/* Shop Column */}
            <div>
              <h5 className="text-xs font-sans uppercase tracking-[0.2em] text-foreground/80 mb-6">Shop</h5>
              <ul className="space-y-3">
                {["New Arrivals", "Women", "Men", "Accessories", "Sale"].map((item) => (
                  <li key={item}>
                    <a href={`/collections/${item.toLowerCase().replace(" ", "-")}`} className="text-sm text-foreground/50 hover:text-accent transition-colors font-sans tracking-wide">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h5 className="text-xs font-sans uppercase tracking-[0.2em] text-foreground/80 mb-6">Company</h5>
              <ul className="space-y-3">
                {["Our Story", "Sustainability", "Careers", "Press", "Contact Us"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-foreground/50 hover:text-accent transition-colors font-sans tracking-wide">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care Column */}
            <div>
              <h5 className="text-xs font-sans uppercase tracking-[0.2em] text-foreground/80 mb-6">Customer Care</h5>
              <ul className="space-y-3">
                {["FAQs", "Shipping & Returns", "Size Guide", "Order Tracking", "Gift Cards"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-foreground/50 hover:text-accent transition-colors font-sans tracking-wide">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-foreground/10 py-6 px-4 md:px-12">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-xs text-foreground/40 font-sans tracking-wide">
                © {new Date().getFullYear()} UrbanMuse. All rights reserved.
              </p>
              <div className="flex gap-6 text-xs text-foreground/40 font-sans tracking-wide">
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-foreground transition-colors">Cookie Settings</a>
              </div>
              {/* Payment Methods */}
              <div className="flex gap-3 items-center text-foreground/30">
                {["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"].map((method) => (
                  <span key={method} className="text-[10px] font-sans uppercase tracking-widest border border-foreground/15 px-2 py-1 rounded-sm">{method}</span>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
