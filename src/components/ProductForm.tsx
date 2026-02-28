"use client";

import { useState } from 'react';
import { Product } from '@/types/shopify';
import { useCart } from '@/hooks/useCart';
import { motion } from 'framer-motion';

export default function ProductForm({ product }: { product: Product }) {
    const [selectedVariant, setSelectedVariant] = useState(product.variants?.edges[0]?.node || null);
    const [adding, setAdding] = useState(false);
    const { addItemToCart } = useCart();

    // Extract options (assuming standard Shopify options setup like Size, Color)
    const optionsMap = new Map<string, Set<string>>();
    product.variants?.edges.forEach(({ node }) => {
        node.selectedOptions.forEach((opt) => {
            if (!optionsMap.has(opt.name)) {
                optionsMap.set(opt.name, new Set());
            }
            optionsMap.get(opt.name)?.add(opt.value);
        });
    });

    const options = Array.from(optionsMap.entries()).map(([name, values]) => ({
        name,
        values: Array.from(values),
    }));

    const handleOptionChange = (name: string, value: string) => {
        if (!selectedVariant) return;

        const currentOptions = selectedVariant.selectedOptions.map(opt =>
            opt.name === name ? { ...opt, value } : opt
        );

        const nextVariant = product.variants?.edges.find(({ node }) =>
            node.selectedOptions.every((opt, index) => opt.value === currentOptions[index].value)
        );

        if (nextVariant) {
            setSelectedVariant(nextVariant.node);
        }
    };

    const handleAddToCart = async () => {
        if (!selectedVariant) return;
        setAdding(true);
        await addItemToCart(selectedVariant.id, 1);
        setAdding(false);
    };

    return (
        <div className="space-y-8 mt-4">
            {options.map((option) => (
                <fieldset key={option.name} className="space-y-4">
                    <legend className="text-sm font-sans tracking-widest uppercase text-foreground/80">
                        {option.name}
                    </legend>
                    <div className="flex flex-wrap gap-3">
                        {option.values.map((val) => {
                            const isSelected = selectedVariant?.selectedOptions.find(o => o.name === option.name)?.value === val;
                            return (
                                <button
                                    key={val}
                                    type="button"
                                    onClick={() => handleOptionChange(option.name, val)}
                                    className={`
                    min-w-[3rem] px-4 py-2 border font-sans text-sm tracking-widest transition-all duration-300
                    ${isSelected
                                            ? 'bg-foreground text-background border-foreground'
                                            : 'bg-transparent text-foreground border-foreground/30 hover:border-foreground'}
                  `}
                                >
                                    {val}
                                </button>
                            );
                        })}
                    </div>
                </fieldset>
            ))}

            <div className="pt-6">
                <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    disabled={!selectedVariant?.availableForSale || adding}
                    className="w-full bg-accent text-background border border-accent hover:border-foreground hover:bg-foreground transition-all duration-300 py-5 px-8 font-sans uppercase tracking-widest text-sm flex justify-center items-center"
                >
                    {adding ? 'Adding to Cart...' : selectedVariant?.availableForSale ? 'Add to Cart' : 'Sold Out'}
                </motion.button>
            </div>
        </div>
    );
}
