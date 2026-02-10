import Link from "next/link";

const Hero = () => {
    return (
        <header className="relative pt-44 pb-24 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                    src="/bannerbg.png"
                    alt="Background"
                    className="w-full h-full object-cover opacity-30 select-none pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>

                {/* Subtle Ambient Background Lights (Moving) for depth */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
                    <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[130px] animate-float-slow"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[110px] animate-pulse-slow"></div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                    <span className="text-xs font-bold tracking-widest uppercase">
                        Soluciones que se pagan solas con tu ahorro
                    </span>
                </div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[1.1] mb-8 max-w-5xl mx-auto">
                    Todo tu <span className="text-primary italic">negocio en un solo lugar</span>, hecho a medida
                </h1>
                <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
                    Dejá de saltar entre mil planillas y herramientas que no se hablan entre sí.
                    Creamos el sistema central que integra toda tu operación en una sola plataforma personalizada.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        href="/cotizar"
                        className="w-full sm:w-auto bg-primary text-black px-10 py-5 rounded-xl font-extrabold text-lg hover:shadow-[0_0_30px_rgba(19,236,109,0.4)] transition-all"
                    >
                        Quiero desarrollar mi idea
                    </Link>
                    <a
                        href="#resultados"
                        className="w-full sm:w-auto glass text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/10 transition-all border border-white/10 text-center"
                    >
                        Ver Cómo Ayudamos a Otros
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Hero;
