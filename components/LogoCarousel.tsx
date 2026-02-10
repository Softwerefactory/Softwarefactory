"use client";

const logos = [
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Supabase", icon: "https://www.vectorlogo.zone/logos/supabase/supabase-icon.svg" },
    { name: "Google", icon: "https://www.vectorlogo.zone/logos/google/google-icon.svg" },
    { name: "OpenAI", icon: "https://www.vectorlogo.zone/logos/openai/openai-icon.svg" },
    { name: "Amazon", icon: "https://www.vectorlogo.zone/logos/amazon/amazon-icon.svg" },
    { name: "MercadoLibre", icon: "https://www.vectorlogo.zone/logos/mercadolibre/mercadolibre-icon.svg" },
    { name: "GoDaddy", icon: "https://www.vectorlogo.zone/logos/godaddy/godaddy-icon.svg" },
    { name: "Hostinger", icon: "https://www.vectorlogo.zone/logos/hostinger/hostinger-icon.svg" },
    { name: "Cloudflare", icon: "https://www.vectorlogo.zone/logos/cloudflare/cloudflare-icon.svg" },
];

const LogoCarousel = () => {
    // Duplicate logos to create seamless loop
    const displayLogos = [...logos, ...logos, ...logos];

    return (
        <div className="w-full bg-[#080808] py-12 border-y border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
                <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/30">
                    Tecnologías que impulsan nuestras soluciones
                </p>
            </div>
            <div className="relative flex overflow-hidden">
                <div className="flex animate-scroll whitespace-nowrap">
                    {displayLogos.map((logo, index) => (
                        <div
                            key={`${logo.name}-${index}`}
                            className="flex items-center gap-3 px-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300 pointer-events-none"
                        >
                            <img
                                src={logo.icon}
                                alt={logo.name}
                                className="h-8 w-auto brightness-0 invert opacity-100 sm:h-10"
                                onError={(e) => {
                                    // Fallback to text if image fails
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                }}
                            />
                            <span className="text-xl font-black tracking-tighter text-white/80">{logo.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LogoCarousel;
