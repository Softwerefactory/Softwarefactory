const faqs = [
    {
        q: "¿Necesito tener conocimientos técnicos para trabajar con ustedes?",
        a: "Para nada. Nosotros nos encargamos de toda la complejidad técnica. Tu papel es decirnos cómo funciona tu negocio y qué problemas quieres resolver; nosotros traducimos eso en soluciones que ahorran tiempo y dinero.",
    },
    {
        q: "¿Cómo sé que el software realmente me va a ahorrar dinero?",
        a: "Antes de programar una sola línea, hacemos un análisis de tus procesos actuales. Si vemos que una automatización te ahorra 20 horas de trabajo manual a la semana, el sistema se paga solo en pocos meses.",
    },
    {
        q: "¿Qué pasa si mis procesos cambian en el futuro?",
        a: "Creamos sistemas flexibles que crecen contigo. Si tu empresa escala o cambia de rumbo, el software se adapta. No te quedas 'atrapado' con una tecnología vieja.",
    },
    {
        q: "¿Es muy caro desarrollar un software a medida?",
        a: "Lo vemos como una inversión, no como un gasto. Un sistema a medida elimina errores humanos que hoy te están costando plata. Además, ofrecemos planes escalables para que puedas empezar poco a poco.",
    },
];

const FAQ = () => {
    return (
        <section className="py-24 bg-[#0B0B0B]" id="faq">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-16 text-white">
                    Preguntas frecuentes de <span className="text-primary italic">dueños de negocio</span>
                </h2>
                <div className="space-y-6">
                    {faqs.map((faq, i) => (
                        <div key={i} className="p-8 rounded-2xl glass border border-white/5 hover:border-primary/20 transition-all">
                            <h4 className="text-xl font-bold mb-4 text-white flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs">?</span>
                                {faq.q}
                            </h4>
                            <p className="text-white/60 leading-relaxed pl-9">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
