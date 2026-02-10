const services = [
    {
        icon: "trending_up",
        title: "Venta Online",
        desc: "Llega a más clientes con una plataforma que vende sola las 24 horas.",
    },
    {
        icon: "smartphone",
        title: "App Propia",
        desc: "Tu negocio en el bolsillo de tus clientes con una app fácil de usar.",
    },
    {
        icon: "speed",
        title: "Sistemas Rápidos",
        desc: "Nada de esperas lentas. Tu equipo trabajará más rápido que nunca.",
    },
    {
        icon: "draw",
        title: "Diseño Vendedor",
        desc: "Interfaces que guían a tus clientes a comprar más y mejor.",
    },
    {
        icon: "psychology",
        title: "Inteligencia",
        desc: "Usamos lo último en tecnología para predecir tus ventas y stock.",
    },
    {
        icon: "security",
        title: "100% Seguro",
        desc: "Tu dinero y tus datos protegidos con los mayores estándares.",
    },
    {
        icon: "hub",
        title: "Todo Conectado",
        desc: "Hacemos que tus programas actuales hablen entre sí sin errores.",
    },
    {
        icon: "support_agent",
        title: "Soporte Total",
        desc: "Nunca estarás solo. Respondemos tus dudas en minutos, siempre.",
    },
];

const ServicesGrid = () => {
    return (
        <section className="py-24 bg-[#080808]" id="servicios">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 rounded-3xl overflow-hidden">
                    {services.map((s, i) => (
                        <div
                            key={i}
                            className="bg-surface-dark p-10 hover:bg-white/5 transition-colors"
                        >
                            <span className="material-icons text-primary mb-6 text-4xl">
                                {s.icon}
                            </span>
                            <h5 className="font-bold text-lg mb-2 text-white">{s.title}</h5>
                            <p className="text-white/40 text-sm">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesGrid;
