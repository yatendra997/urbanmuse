import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export default function HeroSection() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
                alt="Luxury Fashion Hero"
                fill
                priority
                className="object-cover object-top opacity-50"
                sizes="100vw"
            />
            <div className="absolute inset-0 bg-background/20" />

            <FadeIn className="relative z-10 text-center px-4 max-w-5xl mx-auto" direction="up">
                <h1 className="title-large mb-6 text-foreground tracking-tighter">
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
    );
}
