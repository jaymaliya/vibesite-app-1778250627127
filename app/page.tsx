const products = [
  {
    id: 1,
    name: "AquaSlim Pro",
    tagline: "Ultra-light. All-day hydration.",
    price: 2499,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    color: "Matte Indigo",
    badge: "Best Seller",
    badgeColor: "bg-brand-primary"
  },
  {
    id: 2,
    name: "HydroCore 32oz",
    tagline: "Double-wall insulated perfection.",
    price: 3299,
    originalPrice: 4299,
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&q=80",
    color: "Frost White",
    badge: "New",
    badgeColor: "bg-emerald-500"
  },
  {
    id: 3,
    name: "PureFlow Glass",
    tagline: "Borosilicate glass. Pure taste.",
    price: 1999,
    originalPrice: 2799,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80",
    color: "Clear / Bamboo",
    badge: "Eco",
    badgeColor: "bg-green-600"
  },
  {
    id: 4,
    name: "ThermoMax Elite",
    tagline: "24hr cold. 12hr hot.",
    price: 3999,
    originalPrice: 5499,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&q=80",
    color: "Obsidian Black",
    badge: "Premium",
    badgeColor: "bg-amber-500"
  }
];

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1M4.22 4.22l.71.71m13.93 13.93.71.71M3 12h1m16 0h1M4.93 19.07l.71-.71M18.36 5.64l.71-.71" />
        <circle cx="12" cy="12" r="4" strokeLinecap="round" />
      </svg>
    ),
    title: "BPA-Free Materials",
    desc: "Every bottle is crafted from food-grade, toxin-free materials for safe daily use."
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: "Smart Hydration Tracking",
    desc: "Built-in time markers remind you to stay on track with your daily water intake goals."
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Lifetime Guarantee",
    desc: "We stand behind every bottle. If it breaks, we replace it. No questions asked."
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
    title: "Eco-Friendly Design",
    desc: "Sustainable materials and manufacturing processes to reduce your environmental footprint."
  }
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-indigo-100 text-brand-primary text-xs font-semibold px-3 py-1 rounded-full mb-5 tracking-wide uppercase">
              New Collection 2024
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Hydration,
              <br />
              <span className="text-brand-primary">Redesigned.</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-md">
              Premium water bottles engineered for modern life. Minimalist design meets maximum performance — from gym to boardroom.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/#products" className="bg-brand-primary text-white font-semibold px-8 py-3.5 rounded-full hover:bg-brand-secondary transition-colors shadow-lg shadow-indigo-200 text-center">
                Explore Collection
              </a>
              <a href="/checkout" className="border border-gray-200 text-gray-700 font-semibold px-8 py-3.5 rounded-full hover:border-brand-primary hover:text-brand-primary transition-colors text-center">
                Buy Now
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">50K+</p>
                <p className="text-xs text-gray-500 mt-0.5">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">4.9★</p>
                <p className="text-xs text-gray-500 mt-0.5">Avg Rating</p>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">100%</p>
                <p className="text-xs text-gray-500 mt-0.5">BPA-Free</p>
              </div>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl transform rotate-3 scale-95 opacity-60"></div>
            <img
              src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700&q=85"
              alt="Premium Water Bottle"
              className="relative z-10 w-72 md:w-96 h-auto object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <span className="inline-block bg-indigo-50 text-brand-primary text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Our Range</span>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Find Your Perfect Bottle</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Each bottle is thoughtfully designed for durability, style, and optimal hydration performance.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative overflow-hidden bg-gray-50 h-56">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-semibold px-2.5 py-1 rounded-full`}>
                  {product.badge}
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-400 mb-1">{product.color}</p>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{product.tagline}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-extrabold text-gray-900">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-400 line-through ml-2">₹{product.originalPrice.toLocaleString()}</span>
                  </div>
                  <a
                    href="/checkout"
                    className="bg-brand-primary text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-brand-secondary transition-colors"
                  >
                    Buy
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <span className="inline-block bg-indigo-50 text-brand-primary text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">Why Choose Us</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Built for Your Lifestyle</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Every detail is intentional. Every feature is purposeful.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-indigo-50 text-brand-primary rounded-xl flex items-center justify-center mb-5">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-brand-primary to-brand-secondary rounded-3xl p-10 md:p-14 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to Upgrade Your Hydration?</h2>
          <p className="text-indigo-100 mb-8 max-w-lg mx-auto">Join 50,000+ health-conscious consumers who trust WaterBottle for their daily hydration needs.</p>
          <a
            href="/checkout"
            className="inline-block bg-white text-brand-primary font-bold px-10 py-4 rounded-full hover:bg-indigo-50 transition-colors shadow-xl"
          >
            Order Now — Free Shipping
          </a>
        </div>
      </section>
    </div>
  );
}