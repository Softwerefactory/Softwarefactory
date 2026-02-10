import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="fixed top-0 w-full z-[100] bg-background/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center">
                    <img
                        src="/logo.png"
                        alt="Software Factory Logo"
                        className="h-16 w-auto object-contain"
                    />
                </Link>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                    <a className="hover:text-primary transition-colors" href="#ahorro-tiempo">
                        Cómo ahorras tiempo
                    </a>
                    <a className="hover:text-primary transition-colors" href="#resultados">
                        Resultados Reales
                    </a>
                    <a className="hover:text-primary transition-colors" href="#porque-nosotros">
                        Por qué elegirnos
                    </a>
                    <a className="hover:text-primary transition-colors" href="#paso-a-paso">
                        Paso a paso
                    </a>
                </div>
                <Link
                    href="/cotizar"
                    className="bg-primary hover:bg-primary/90 text-black px-6 py-2.5 rounded-lg font-bold text-sm transition-all transform hover:scale-105"
                >
                    Postular mi idea
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
