import Image from "next/image";
import Link from "next/link";

export default function CategorySplit() {
    return (
        <section className="w-full grid md:grid-cols-2 h-[80vh]">
            <Link href="/collections/women" className="relative group overflow-hidden block">
                <Image
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop"
                    alt="Women Collection"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-background/10 group-hover:bg-background/30 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h2 className="text-4xl md:text-6xl text-foreground font-semibold tracking-tighter mix-blend-difference">WOMEN</h2>
                </div>
            </Link>

            <Link href="/collections/men" className="relative group overflow-hidden block">
                <Image
                    src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1920&auto=format&fit=crop"
                    alt="Men Collection"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-background/10 group-hover:bg-background/30 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h2 className="text-4xl md:text-6xl text-foreground font-semibold tracking-tighter mix-blend-difference">MEN</h2>
                </div>
            </Link>
        </section>
    );
}
