"use client";

const projects = [
    {
        title: "Karting Tech Pro",
        subtitle: "Sistemas de Competición (EE.UU.)",
        desc: "Plataforma de ingeniería para equipos de Karting de alto rendimiento. Gestión de telemetría, configuración de chasis y acceso instantáneo para mecánicos en pista.",
        status: "85% - Alpha Testing",
        icon: "settings_input_component",
    },
    {
        title: "LegalMind AI",
        subtitle: "Agente IA para Escribanías",
        desc: "Agente de inteligencia artificial especializado en procesos notariales. Automatiza el análisis de documentación compleja y acelera los trámites legales con precisión absoluta.",
        status: "60% - En Desarrollo",
        icon: "psychology",
    },
    {
        title: "MineNetwork",
        subtitle: "Red Social Industrial",
        desc: "Ecosistema digital para la industria minera. Compra, venta y alquiler de maquinaria pesada entre proveedores verificados de toda la región.",
        status: "40% - Diseño de Arquitectura",
        icon: "precision_manufacturing",
    }
];

const Incubadora = () => {
    return (
        <section className="py-24 bg-[#0B0B0B] relative overflow-hidden" id="incubadora">
            {/* Ambient Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
                            I+D / Próximamente
                        </span>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-none">
                            La <span className="text-primary italic">Incubadora</span>
                        </h2>
                        <p className="mt-6 text-white/50 text-lg leading-relaxed">
                            No solo construimos software, creamos el futuro de las industrias.
                            Conoce los proyectos que estamos gestando ahora mismo para revolucionar mercados específicos.
                        </p>
                    </div>
                    <div>
                        <div className="flex items-center gap-3 text-white/40">
                            <span className="material-icons animate-spin-slow">loop</span>
                            <span className="text-sm font-bold uppercase tracking-widest">Inspiración en Movimiento</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative h-full bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                        >
                            {/* Decorative Background Icon */}
                            <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-500 pointer-events-none">
                                <span className="material-icons text-[200px] text-white underline italic">{project.icon}</span>
                            </div>

                            <div className="relative z-10 h-full flex flex-col">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform duration-500">
                                    <span className="material-icons text-3xl">{project.icon}</span>
                                </div>

                                <div className="mb-4">
                                    <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                                        {project.subtitle}
                                    </p>
                                    <h3 className="text-2xl font-bold text-white tracking-tight">
                                        {project.title}
                                    </h3>
                                </div>

                                <p className="text-white/40 text-sm leading-relaxed mb-8 flex-grow">
                                    {project.desc}
                                </p>

                                <div className="pt-6 border-t border-white/5">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Progreso</span>
                                        <span className="text-[10px] text-primary font-black uppercase">{project.status}</span>
                                    </div>
                                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary/50 group-hover:bg-primary transition-all duration-1000 ease-out"
                                            style={{ width: project.status.split('%')[0] + '%' }}
                                        ></div>
                                    </div>

                                    <a
                                        href={`https://wa.me/17862881850?text=Hola!%20Me%20interesa%20invertir%20en%20el%20proyecto%20${encodeURIComponent(project.title)}.%20Me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n.`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 w-full py-4 rounded-2xl bg-primary text-black font-black text-sm text-center hover:shadow-[0_0_20px_rgba(19,236,109,0.3)] transition-all duration-300 block uppercase tracking-wider"
                                    >
                                        Quiero invertir
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Incubadora;
