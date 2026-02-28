import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductByHandle, getProducts } from '@/lib/shopify';
import ProductGallery from '@/components/ProductGallery';
import ProductForm from '@/components/ProductForm';
import FadeIn from '@/components/FadeIn';
import Image from 'next/image';
import Link from 'next/link';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
    const resolvedParams = await params;
    const product = await getProductByHandle(resolvedParams.handle);

    if (!product) {
        return { title: 'Product Not Found' };
    }

    const { url, width, height, altText } = product.images.edges[0]?.node || {};

    return {
        title: product.seo?.title || product.title,
        description: product.seo?.description || product.descriptionHtml,
        openGraph: {
            images: url ? [{ url, width, height, alt: altText || product.title }] : [],
        },
    };
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
    const resolvedParams = await params;
    const product = await getProductByHandle(resolvedParams.handle);

    if (!product) return notFound();

    const productJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        description: product.descriptionHtml?.replace(/(<([^>]+)>)/gi, ''),
        image: product.images.edges[0]?.node.url,
        offers: {
            '@type': 'Offer',
            price: product.priceRange.minVariantPrice.amount,
            priceCurrency: product.priceRange.minVariantPrice.currencyCode,
            availability: 'https://schema.org/InStock',
        },
    };

    const relatedProducts = await getProducts(4);
    const filteredRelated = relatedProducts.filter(p => p.handle !== product.handle).slice(0, 4);

    return (
        <div className="min-h-screen bg-background text-foreground pt-24 pb-16 px-4 md:px-8 max-w-[1600px] mx-auto">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-16">
                <div className="relative w-full sticky top-24">
                    <ProductGallery images={product.images.edges.map((edge) => edge.node)} />
                </div>

                <div className="flex flex-col space-y-8 pt-4">
                    <FadeIn direction="up">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold tracking-tight mb-2">
                            {product.title}
                        </h1>
                        <div className="flex items-center space-x-4 mb-6">
                            <span className="text-2xl font-sans tracking-wide">
                                {product.priceRange.minVariantPrice.currencyCode}{' '}
                                {parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}
                            </span>
                            {product.compareAtPriceRange && (
                                <span className="text-xl font-sans text-foreground/50 line-through">
                                    {product.compareAtPriceRange.minVariantPrice.currencyCode}{' '}
                                    {parseFloat(product.compareAtPriceRange.minVariantPrice.amount).toFixed(2)}
                                </span>
                            )}
                        </div>

                        <div
                            className="prose prose-invert border-t border-foreground/10 pt-8"
                            dangerouslySetInnerHTML={{ __html: product.descriptionHtml || '' }}
                        />
                    </FadeIn>

                    <FadeIn direction="up" delay={0.2}>
                        <ProductForm product={product} />
                    </FadeIn>

                    <FadeIn direction="up" delay={0.3} className="space-y-4 pt-12 border-t border-foreground/10 text-sm text-foreground/60 uppercase tracking-widest leading-loose">
                        <p>Complimentary shipping on all orders.</p>
                        <p>Free returns within 14 days.</p>
                        <p>Designed in Paris. Made in Italy.</p>
                    </FadeIn>
                </div>
            </div>

            {filteredRelated.length > 0 && (
                <section className="mt-32 border-t border-foreground/10 pt-24">
                    <FadeIn direction="up">
                        <h2 className="text-3xl font-bold tracking-tight mb-12 text-center md:text-left font-playfair">
                            You May Also Like
                        </h2>
                    </FadeIn>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                        {filteredRelated.map((related, i) => (
                            <FadeIn key={related.id} delay={i * 0.1} direction="up">
                                <Link href={`/products/${related.handle}`} className="group block">
                                    <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-4">
                                        {related.images.edges[0]?.node.url && (
                                            <Image
                                                src={related.images.edges[0].node.url}
                                                alt={related.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                                            />
                                        )}
                                    </div>
                                    <h3 className="text-lg font-medium font-playfair">{related.title}</h3>
                                    <p className="text-sm text-foreground/70 font-sans tracking-wide">
                                        {related.priceRange.minVariantPrice.currencyCode} {parseFloat(related.priceRange.minVariantPrice.amount).toFixed(2)}
                                    </p>
                                </Link>
                            </FadeIn>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
