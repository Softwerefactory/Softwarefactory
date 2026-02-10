const WhatWeDo = () => {
    return (
        <section className="py-24 bg-background-dark relative" id="ahorro-tiempo">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4 italic">
              // CÓMO TE AYUDAMOS
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                            Soluciones reales para dueños que quieren crecer
                        </h3>
                    </div>
                    <p className="text-white/50 max-w-xs text-sm">
                        Diseñamos el sistema que tu empresa necesita para funcionar sola.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="group neon-border p-8 rounded-2xl bg-white/5 relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8 border border-primary/20">
                            <span className="material-icons text-primary text-3xl">timer_off</span>
                        </div>
                        <h4 className="text-2xl font-bold mb-4 text-white">Adiós a lo manual</h4>
                        <p className="text-white/60 leading-relaxed">
                            Digitalizamos tus procesos para que dejes de usar hojas sueltas y excels infinitos que solo generan confusión.
                        </p>
                    </div>
                    {/* Card 2 */}
                    <div className="group neon-border p-8 rounded-2xl bg-white/5 relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8 border border-primary/20">
                            <span className="material-icons text-primary text-3xl">attach_money</span>
                        </div>
                        <h4 className="text-2xl font-bold mb-4 text-white">Cero Errores Costosos</h4>
                        <p className="text-white/60 leading-relaxed">
                            Automatizamos tareas repetitivas. Un sistema no se cansa ni se equivoca, ahorrándote miles en pérdidas operativas.
                        </p>
                    </div>
                    {/* Card 3 */}
                    <div className="group neon-border p-8 rounded-2xl bg-white/5 relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8 border border-primary/20">
                            <span className="material-icons text-primary text-3xl">ads_click</span>
                        </div>
                        <h4 className="text-2xl font-bold mb-4 text-white">Control desde el Celular</h4>
                        <p className="text-white/60 leading-relaxed">
                            Ten toda la información de tu negocio en un solo panel. Toma decisiones con datos reales, no con presentimientos.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatWeDo;
