const DashboardSect = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-background-dark">
            <div className="absolute inset-0 bg-gradient-radial from-primary/5 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8 text-white">
                    Tu negocio bajo{" "}
                    <span className="text-primary underline decoration-primary/30 underline-offset-8 italic">
                        control total
                    </span>
                </h2>
                <p className="text-xl text-white/60 max-w-2xl mx-auto mb-16">
                    Ten la tranquilidad de saber exactamente qué pasa en tu empresa en cada momento.
                    Toma decisiones inteligentes basadas en números reales, no en suposiciones.
                </p>
            </div>
        </section>
    );
};

export default DashboardSect;
