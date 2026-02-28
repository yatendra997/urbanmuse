import { notFound } from 'next/navigation';
import { getProducts, getCollections } from '@/lib/shopify';
import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';

export const revalidate = 60; // ISR rendering

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }) {
    const resolvedParams = await params;
    const collections = await getCollections(10);
    const collection = collections.find(c => c.handle === resolvedParams.handle);

    if (!collection && resolvedParams.handle !== 'all') {
        return { title: 'Collection Not Found' };
    }

    const title = resolvedParams.handle === 'all' ? 'All Collections' : collection?.title;

    return {
        title: `${title} | UrbanMuse`,
        description: `Shop the latest ${title} collection from UrbanMuse.`,
    };
}

export default async function CollectionPage({ params }: { params: Promise<{ handle: string }> }) {
    const resolvedParams = await params;

    // Here we would ideally filter products by collection handle using the Shopify Storefront API
    // Since we don't have a getProductsByCollection query implemented, we'll fetch general products
    // and pretend to filter or show all.
    const allProducts = await getProducts(20).catch(() => []);

    // Basic mock filtering logic
    const products = resolvedParams.handle === 'all'
        ? allProducts
        : allProducts.filter(p => p.title.toLowerCase().includes(resolvedParams.handle) || p.handle.includes(resolvedParams.handle));

    return (
        <div className="min-h-screen bg-background pt-32 pb-16 px-4 md:px-12 max-w-[1600px] mx-auto">
            <FadeIn direction="up">
                <div className="mb-16 border-b border-foreground/10 pb-8 flex flex-col md:flex-row md:items-end justify-between">
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-bold tracking-tighter uppercase mb-4 md:mb-0">
                        {resolvedParams.handle.replace('-', ' ')}
                    </h1>
                    <p className="text-foreground/60 font-sans tracking-widest text-sm uppercase">
                        {products.length} {products.length === 1 ? 'Item' : 'Items'}
                    </p>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-16">
                {products.map((product, i) => (
                    <FadeIn key={product.id} delay={i * 0.05} direction="up">
                        <Link href={`/products/${product.handle}`} className="group block">
                            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-6 group-hover:bg-neutral-800 transition-colors">
                                {product.images.edges[0]?.node.url && (
                                    <Image
                                        src={product.images.edges[0].node.url}
                                        alt={product.images.edges[0].node.altText || product.title}
                                        fill
                                        className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03] opacity-90 group-hover:opacity-100"
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                )}
                                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors duration-500" />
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

                {products.length === 0 && (
                    <div className="col-span-full text-center py-20 text-foreground/50 tracking-widest font-sans uppercase">
                        No products found in this collection.
                    </div>
                )}
            </div>
        </div>
    );
}
