import { getProducts } from '@/lib/shopify';
import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';

export const revalidate = 60; // ISR rendering

export const metadata = {
    title: 'Search | UrbanMuse',
    description: 'Search for luxury minimal fashion products.',
};

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const resolvedParams = await searchParams;
    const q = typeof resolvedParams.q === 'string' ? resolvedParams.q : '';

    // In a real application, you would pass `q` to getProducts via a Storefront API title/vendor search query.
    // Here we mock a generic search filter.
    const allProducts = await getProducts(50).catch(() => []);
    const products = q
        ? allProducts.filter((p) =>
            p.title.toLowerCase().includes(q.toLowerCase()) ||
            p.descriptionHtml?.toLowerCase().includes(q.toLowerCase())
        )
        : [];

    return (
        <div className="min-h-screen bg-background pt-32 pb-16 px-4 md:px-12 max-w-[1600px] mx-auto">
            <FadeIn direction="up">
                {/* Search Bar UI */}
                <form action="/search" method="GET" className="mb-16 border-b border-foreground/30 flex items-center">
                    <input
                        type="text"
                        name="q"
                        defaultValue={q}
                        placeholder="Search our store..."
                        className="w-full bg-transparent border-none outline-none font-playfair text-3xl md:text-5xl lg:text-6xl text-foreground placeholder-foreground/20 py-4 focus:ring-0"
                        autoFocus
                    />
                    <button type="submit" className="text-sm font-sans uppercase tracking-widest text-foreground hover:text-foreground/50 transition-colors">
                        Search
                    </button>
                </form>

                {q && (
                    <p className="text-foreground/60 font-sans tracking-widest text-sm uppercase mb-12">
                        Showing {products.length} {products.length === 1 ? 'results' : 'results'} for "{q}"
                    </p>
                )}
            </FadeIn>

            {q && products.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
                    {products.map((product, i) => (
                        <FadeIn key={product.id} delay={i * 0.05} direction="up">
                            <Link href={`/products/${product.handle}`} className="group block">
                                <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-6">
                                    {product.images.edges[0]?.node.url && (
                                        <Image
                                            src={product.images.edges[0].node.url}
                                            alt={product.images.edges[0].node.altText || product.title}
                                            fill
                                            className="object-cover object-center transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        />
                                    )}
                                </div>
                                <div className="flex flex-col items-center justify-center text-center space-y-2">
                                    <h3 className="text-lg font-playfair">{product.title}</h3>
                                    <p className="text-sm text-foreground/70 font-sans tracking-wide">
                                        {product.priceRange.minVariantPrice.currencyCode} {parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}
                                    </p>
                                </div>
                            </Link>
                        </FadeIn>
                    ))}
                </div>
            )}

            {q && products.length === 0 && (
                <FadeIn direction="up">
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-playfair tracking-tight mb-4">No results found</h2>
                        <p className="font-sans text-sm tracking-widest text-foreground/50 uppercase">Try broad terms like "jacket" or "shirt"</p>
                    </div>
                </FadeIn>
            )}

            {!q && (
                <FadeIn direction="up">
                    <div className="text-center py-20 text-foreground/30 uppercase tracking-widest text-sm font-sans">
                        Enter a search term above
                    </div>
                </FadeIn>
            )}
        </div>
    );
}
