const steps = [
    {
        num: "1",
        title: "Te escuchamos",
        desc: "Entendemos cómo funciona tu negocio y dónde estás perdiendo tiempo o dinero.",
        border: "border-primary",
        shadow: "shadow-[0_0_20px_rgba(19,236,109,0.3)]",
    },
    {
        num: "2",
        title: "Plan de Ahorro",
        desc: "Diseñamos la solución exacta que eliminará tus problemas operativos.",
        border: "border-primary/40",
        shadow: "",
    },
    {
        num: "3",
        title: "Construcción",
        desc: "Creamos tu sistema mientras tú sigues enfocado en lo que importa: vender.",
        border: "border-primary/20",
        shadow: "",
    },
    {
        num: "4",
        title: "Resultados",
        desc: "Encendemos el sistema y empiezas a ver el ahorro y el crecimiento desde el día 1.",
        border: "border-primary/10",
        shadow: "",
    },
];

const Process = () => {
    return (
        <section className="py-24 bg-background-dark" id="paso-a-paso">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold mb-20 text-center text-white">
                    Así te llevamos al <span className="text-primary italic">siguiente nivel</span>
                </h2>
                <div className="relative">
                    <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-white/10"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
                        {steps.map((step, i) => (
                            <div key={i} className="flex flex-col items-center text-center">
                                <div
                                    className={`w-24 h-24 rounded-full bg-background-dark border-4 ${step.border} flex items-center justify-center text-3xl font-black mb-8 relative z-10 text-white ${step.shadow}`}
                                >
                                    {step.num}
                                </div>
                                <h6 className="text-xl font-bold mb-3 text-white">{step.title}</h6>
                                <p className="text-white/50 text-sm max-w-[200px]">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
