"use server";

import { createCart, addToCart } from "@/lib/shopify";
import { cookies } from "next/headers";

export async function addItem(variantId: string, quantity: number) {
    const cookieStore = await cookies();
    let cartId = cookieStore.get('cartId')?.value;

    if (!cartId) {
        const cart = await createCart();
        if (cart) {
            cartId = cart.id;
            cookieStore.set('cartId', cartId);
        } else {
            throw new Error('Could not create cart');
        }
    }

    const updatedCart = await addToCart(cartId, [{ merchandiseId: variantId, quantity }]);
    return updatedCart;
}
