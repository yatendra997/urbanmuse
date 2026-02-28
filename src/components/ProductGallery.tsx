"use client";

import Image from 'next/image';
import { Image as ShopifyImage } from '@/types/shopify';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductGallery({ images }: { images: ShopifyImage[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images.length) {
        return (
            <div className="aspect-[3/4] bg-neutral-900 w-full flex items-center justify-center text-foreground/30 font-sans tracking-widest text-sm uppercase">
                No Image Available
            </div>
        );
    }

    return (
        <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex -mx-4 px-4 overflow-x-auto md:mx-0 md:px-0 md:flex-col gap-4 md:w-24 shrink-0 snap-x">
                {images.map((img, i) => (
                    <button
                        key={img.url}
                        onClick={() => setCurrentIndex(i)}
                        className={`
              relative w-20 h-24 md:w-full md:h-32 shrink-0 snap-start
              ${currentIndex === i ? 'ring-1 ring-foreground opacity-100' : 'opacity-60 hover:opacity-100 transition-opacity'}
            `}
                    >
                        <Image
                            src={img.url}
                            alt={img.altText || `Product Image ${i + 1}`}
                            fill
                            className="object-cover object-center"
                            sizes="96px"
                        />
                    </button>
                ))}
            </div>

            {/* Main Image */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 group">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={images[currentIndex].url}
                            alt={images[currentIndex].altText || 'Product Main Image'}
                            fill
                            priority
                            className="object-cover object-center"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
