"use client";

import { useTransition, useState } from 'react';
import { addItem } from '../../app/actions';
import { Cart } from '@/types/shopify';

export function useCart() {
    const [isPending, startTransition] = useTransition();
    const [cart, setCart] = useState<Cart | null>(null);

    const addItemToCart = (variantId: string, quantity: number) => {
        return new Promise((resolve, reject) => {
            startTransition(async () => {
                try {
                    const updatedCart = await addItem(variantId, quantity);
                    if (updatedCart) {
                        setCart(updatedCart);
                        // In a real app, you might sync this to global state or context
                        resolve(updatedCart);
                    }
                } catch (err) {
                    console.error('Error adding to cart:', err);
                    reject(err);
                }
            });
        });
    };

    return {
        cart,
        isPending,
        addItemToCart,
    };
}
