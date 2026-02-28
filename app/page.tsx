import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/shopify";
import FadeIn from "@/components/FadeIn";

export const revalidate = 60; // ISR rendering (revalidate 60)

export default async function Home() {
  // Fetch products from Shopify
  const products = await getProducts(4).catch(() => []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero.png"
          alt="Luxury Fashion Hero"
          fill
          priority
          className="object-cover object-top opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/20" />

        <FadeIn className="relative z-10 text-center px-4 max-w-5xl mx-auto" direction="up">
          <h1 className="title-large mb-6 text-foreground tracking-tighter text-4xl md:text-6xl font-playfair">
            Elegance <br /> Redefined
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 font-sans font-light max-w-lg mx-auto mb-10">
            A minimalist approach to modern luxury. Discover the new collection.
          </p>
          <Link
            href="/collections/all"
            className="inline-block bg-accent text-background px-8 py-4 font-sans font-medium uppercase tracking-widest text-sm hover:bg-foreground transition-colors duration-300"
          >
            Explore Collection
          </Link>
        </FadeIn>
      </section>

      {/* Men / Women Split */}
      <section className="w-full grid md:grid-cols-2 bg-background">
        <Link href="/collections/women" className="relative group overflow-hidden block bg-neutral-950">
          <div className="relative w-full">
            <Image
              src="/images/women.png"
              alt="Women Collection"
              width={800}
              height={1000}
              className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105 opacity-80"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-background/10 group-hover:bg-background/30 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-4xl md:text-6xl text-foreground font-semibold tracking-tighter mix-blend-difference font-playfair">WOMEN</h2>
            </div>
          </div>
        </Link>

        <Link href="/collections/men" className="relative group overflow-hidden block bg-neutral-950">
          <div className="relative w-full">
            <Image
              src="/images/men.png"
              alt="Men Collection"
              width={800}
              height={1000}
              className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105 opacity-80"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-background/10 group-hover:bg-background/30 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-4xl md:text-6xl text-foreground font-semibold tracking-tighter mix-blend-difference font-playfair">MEN</h2>
            </div>
          </div>
        </Link>
      </section>

      {/* New Arrivals Grid */}
      <section className="py-24 px-4 md:px-12 max-w-[1600px] mx-auto w-full">
        <FadeIn direction="up">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight font-playfair">New Arrivals</h2>
            <Link href="/collections/new" className="hidden md:inline-block text-sm uppercase tracking-widest border-b border-foreground pb-1 hover:text-accent transition-colors">
              View All
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {/* Shopify products */}
          {products.map((product, i) => (
            <FadeIn key={product.id} delay={i * 0.1} direction="up">
              <Link href={`/products/${product.handle}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-background mb-4">
                  {product.images.edges[0]?.node.url ? (
                    <Image
                      src={product.images.edges[0].node.url}
                      alt={product.images.edges[0].node.altText || product.title}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-neutral-900" />
                  )}
                </div>
                <div className="flex flex-col space-y-1">
                  <h3 className="text-lg font-medium truncate font-playfair">{product.title}</h3>
                  <p className="text-sm text-foreground/70 font-sans tracking-wide">
                    {product.priceRange.minVariantPrice.currencyCode} {parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}
                  </p>
                </div>
              </Link>
            </FadeIn>
          ))}
          {/* Fallback items with local images */}
          {products.length === 0 && (
            [
              { name: "Beige Crop Sweatshirt Set", price: "USD 189.00", img: "/images/arrival-1.png" },
              { name: "Classic White Tee", price: "USD 79.00", img: "/images/arrival-2.png" },
              { name: "Retro Suede Sneakers", price: "USD 249.00", img: "/images/arrival-3.png" },
              { name: "Denim Essentials Kit", price: "USD 329.00", img: "/images/arrival-4.png" },
            ].map((item, i) => (
              <FadeIn key={`arrival-${i}`} delay={i * 0.1} direction="up">
                <div className="group block cursor-pointer">
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-4">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <h3 className="text-lg font-medium font-playfair">{item.name}</h3>
                    <p className="text-sm text-foreground/70 font-sans tracking-wide">{item.price}</p>
                  </div>
                </div>
              </FadeIn>
            ))
          )}
        </div>
      </section>

      {/* Editorial Banner */}
      <section className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000&auto=format&fit=crop"
          alt="Editorial"
          fill
          className="object-cover opacity-60"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/40" />
        <FadeIn className="relative z-10 text-center max-w-3xl px-4" direction="up">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 italic leading-tight font-playfair">
            "Simplicity is the keynote of all true elegance."
          </h2>
          <Link
            href="/editorial"
            className="inline-block mt-8 border border-foreground px-8 py-3 font-sans text-sm tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            Read The Journal
          </Link>
        </FadeIn>
      </section>

      {/* Trust Badges Strip */}
      <section className="border-y border-foreground/10 py-12 px-4">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: "M20 21v-2a4 4 0 0 0-3-3.87M9 21v-2a4 4 0 0 1 3-3.87m0 0a4 4 0 0 0 0-7.74", label: "Free Shipping", desc: "On orders over $200" },
            { icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", label: "Secure Checkout", desc: "256-bit SSL encryption" },
            { icon: "M3 12h1m8-9v1M5.6 5.6l.7.7M21 12h-1m-2.6-6.4l-.7.7M12 21v-1", label: "Easy Returns", desc: "14-day free returns" },
            { icon: "M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9m0 3a3 3 0 0 1 0 6 3 3 0 0 1 0-6", label: "Sustainable", desc: "Eco-conscious materials" },
          ].map((badge) => (
            <FadeIn key={badge.label} direction="up" className="flex flex-col items-center text-center gap-3">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                <path d={badge.icon} />
              </svg>
              <div>
                <p className="text-sm font-sans uppercase tracking-[0.15em] text-foreground mb-1">{badge.label}</p>
                <p className="text-xs text-foreground/40 font-sans tracking-wide">{badge.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* As Seen In — Press */}
      <section className="py-20 px-4">
        <FadeIn direction="up">
          <p className="text-center text-xs font-sans uppercase tracking-[0.3em] text-foreground/30 mb-12">As Seen In</p>
          <div className="flex justify-center items-center gap-12 md:gap-20 flex-wrap max-w-[1200px] mx-auto opacity-40">
            {["VOGUE", "GQ", "HARPER'S BAZAAR", "ELLE", "ESQUIRE"].map((name) => (
              <span key={name} className="font-playfair text-xl md:text-2xl tracking-[0.1em] text-foreground/70 hover:text-foreground transition-colors duration-300 cursor-default">{name}</span>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Instagram Grid */}
      <section className="py-24 px-4 hidden md:block">
        <FadeIn direction="up">
          <h2 className="text-2xl font-bold tracking-tight text-center mb-12 font-playfair">@URBANMUSE</h2>
        </FadeIn>
        <div className="grid grid-cols-4 gap-1 max-w-[1600px] mx-auto">
          {[
            "/images/insta-1.png",
            "/images/insta-2.png",
            "/images/insta-3.png",
            "/images/insta-4.png"
          ].map((url, i) => (
            <div key={i} className="relative aspect-square overflow-hidden group">
              <Image
                src={url}
                alt={`Instagram ${i}`}
                fill
                className="object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-105 transform"
                sizes="25vw"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
