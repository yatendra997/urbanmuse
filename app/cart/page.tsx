import { cookies } from "next/headers";
import { shopifyFetch } from "@/lib/shopify";
import { Cart } from "@/types/shopify";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";

const GET_CART_QUERY = `
  query getCart($id: ID!) {
    cart(id: $id) {
      id
      checkoutUrl
      lines(first: 100) {
        edges {
          node {
            id
            quantity
            merchandise {
              ... on ProductVariant {
                id
                title
                price {
                  amount
                  currencyCode
                }
                product {
                  title
                  handle
                  images(first: 1) {
                    edges {
                      node {
                        url
                        altText
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export default async function CartPage() {
    const cookieStore = await cookies();
    const cartId = cookieStore.get('cartId')?.value;

    let cart: Cart | null = null;
    if (cartId) {
        try {
            const { body } = await shopifyFetch<{ cart: Cart }>({
                query: GET_CART_QUERY,
                variables: { id: cartId },
            });
            cart = body?.cart || null;
        } catch {
            // Handle cart fetch error silently
        }
    }

    const lines = cart?.lines?.edges || [];

    return (
        <div className="min-h-screen bg-background pt-32 pb-16 px-4 md:px-8 max-w-4xl mx-auto">
            <FadeIn direction="up">
                <h1 className="text-4xl md:text-5xl font-playfair font-bold tracking-tight mb-12 border-b border-foreground/10 pb-8">
                    Shopping Bag
                </h1>

                {lines.length === 0 ? (
                    <div className="text-center py-20">
                        <h2 className="text-xl font-sans tracking-widest text-foreground/60 mb-8 uppercase">Your bag is empty</h2>
                        <Link
                            href="/"
                            className="inline-block border border-foreground px-8 py-3 text-sm font-sans uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-12">
                        <ul className="space-y-8">
                            {lines.map(({ node }) => (
                                <li key={node.id} className="flex gap-6 py-6 border-b border-foreground/5">
                                    <div className="relative w-24 h-32 bg-neutral-900 shrink-0">
                                        {node.merchandise.product.images?.edges[0]?.node.url && (
                                            <Image
                                                src={node.merchandise.product.images.edges[0].node.url}
                                                alt={node.merchandise.product.title}
                                                fill
                                                className="object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="flex flex-col flex-grow justify-between">
                                        <div className="flex justify-between">
                                            <div>
                                                <h3 className="font-playfair text-xl font-medium">{node.merchandise.product.title}</h3>
                                                <p className="text-sm font-sans text-foreground/60 tracking-wider mt-1 uppercase">
                                                    {node.merchandise.title !== 'Default Title' ? node.merchandise.title : 'Standard'}
                                                </p>
                                            </div>
                                            <p className="font-sans tracking-wide">
                                                {node.merchandise.price.currencyCode} {parseFloat(node.merchandise.price.amount).toFixed(2)}
                                            </p>
                                        </div>
                                        <div className="flex justify-between items-end">
                                            <span className="text-sm border border-foreground/20 px-3 py-1">Qty: {node.quantity}</span>
                                            <button className="text-xs uppercase tracking-widest text-foreground/50 hover:text-foreground transition-colors border-b border-transparent hover:border-foreground pb-0.5">
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col items-end pt-8">
                            <a
                                href={cart?.checkoutUrl}
                                className="bg-accent text-background px-12 py-4 uppercase font-sans tracking-widest text-sm hover:bg-foreground transition-colors"
                            >
                                Proceed to Checkout
                            </a>
                            <p className="text-xs text-foreground/50 tracking-wider mt-4">Shipping & taxes calculated at checkout.</p>
                        </div>
                    </div>
                )}
            </FadeIn>
        </div>
    );
}
