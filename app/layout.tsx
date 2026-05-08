import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Water Bottle — Modern Hydration",
  description: "Premium water bottles for health-conscious consumers. Sleek, functional, and beautifully designed."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="9" y="2" width="10" height="3" rx="1.5" fill="#6366f1"/>
                <path d="M7 7h14l-2 17H9L7 7z" fill="#6366f1" fillOpacity="0.15" stroke="#6366f1" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M10 13c1.5-1.5 6.5-1.5 8 0" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="text-lg font-700 text-gray-900 font-bold tracking-tight">WaterBottle</span>
            </a>
            <nav className="hidden md:flex items-center gap-8">
              <a href="/" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">Home</a>
              <a href="/#products" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">Products</a>
              <a href="/#features" className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">Features</a>
            </nav>
            <a href="/checkout" className="bg-brand-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-brand-secondary transition-colors shadow-sm">
              Shop Now
            </a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-950 text-gray-400 mt-24">
          <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <svg width="22" height="22" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="9" y="2" width="10" height="3" rx="1.5" fill="#818cf8"/>
                  <path d="M7 7h14l-2 17H9L7 7z" fill="#818cf8" fillOpacity="0.15" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M10 13c1.5-1.5 6.5-1.5 8 0" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span className="text-white font-bold">WaterBottle</span>
              </div>
              <p className="text-sm leading-relaxed">Premium hydration solutions for the modern lifestyle. Stay refreshed, stay healthy.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/#products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="/checkout" className="hover:text-white transition-colors">Checkout</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>hello@waterbottle.store</li>
                <li>+1 (800) 123-4567</li>
                <li>Mon–Fri, 9am–6pm EST</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 text-center py-5 text-xs text-gray-600">
            © {new Date().getFullYear()} WaterBottle. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}