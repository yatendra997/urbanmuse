export interface Money {
    amount: string;
    currencyCode: string;
}

export interface Image {
    url: string;
    altText?: string;
    width?: number;
    height?: number;
}

export interface ProductVariant {
    id: string;
    title: string;
    availableForSale: boolean;
    price: Money;
    selectedOptions: {
        name: string;
        value: string;
    }[];
}

export interface Product {
    id: string;
    title: string;
    handle: string;
    descriptionHtml?: string;
    priceRange: {
        minVariantPrice: Money;
    };
    compareAtPriceRange?: {
        minVariantPrice: Money;
    } | null;
    images: {
        edges: {
            node: Image;
        }[];
    };
    variants?: {
        edges: {
            node: ProductVariant;
        }[];
    };
    seo?: {
        title?: string;
        description?: string;
    };
}

export interface Collection {
    id: string;
    title: string;
    handle: string;
    image?: Image | null;
}

export interface CartLine {
    id: string;
    quantity: number;
    merchandise: {
        id: string;
        title: string;
        price: Money;
        product: {
            title: string;
            handle: string;
            images?: {
                edges: {
                    node: Image;
                }[];
            };
        };
    };
}

export interface Cart {
    id: string;
    checkoutUrl: string;
    lines?: {
        edges: {
            node: CartLine;
        }[];
    };
}
