const SeedToTree = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-background-dark">
            {/* Background elements to represent growth/nature in a tech way */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="glass p-12 md:p-20 rounded-[3rem] border border-white/10 flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 text-primary">
                            <span className="material-icons text-sm">nature</span>
                            <span className="text-xs font-bold uppercase tracking-widest">Nuestra Filosofía</span>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
                            Cada idea es una <span className="text-primary italic">semilla</span>
                        </h2>

                        <div className="space-y-6 text-lg md:text-xl text-white/70 leading-relaxed font-medium">
                            <p>
                                Nunca sabemos qué tan grande va a crecer el árbol, pero depende de nosotros cuidarlo desde el primer día.
                            </p>
                            <p className="text-white">
                                Con esta mentalidad, hemos acompañado proyectos que empezaron como un boceto y se convirtieron en sistemas de <span className="text-primary font-black underline decoration-primary/30 underline-offset-8">+145.000 USD.</span>
                            </p>
                            <p>
                                En nuestra factory, tomamos todas las ideas por igual. Porque en el mundo de los negocios, nunca se sabe de dónde va a salir el próximo <span className="italic text-primary">"árbol gigante"</span>.
                            </p>
                        </div>

                        <div className="mt-12 flex flex-col sm:flex-row gap-6 items-center">
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-12 h-12 rounded-full border-2 border-background-dark bg-white/10 flex items-center justify-center overflow-hidden">
                                        <img
                                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`}
                                            alt="Socio"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm text-white/50 font-bold uppercase tracking-tighter">
                                <span className="text-white">+50 ideas</span> transformadas en realidad
                            </p>
                        </div>
                    </div>

                    <div className="flex-1 w-full relative">
                        <div className="relative aspect-square max-w-md mx-auto">
                            {/* Abstract Tech-Tree representation */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px] animate-pulse"></div>
                            <div className="relative z-10 w-full h-full flex items-center justify-center">
                                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-primary flex items-center justify-center bg-background-dark shadow-[0_0_50px_rgba(19,236,109,0.5)]">
                                    <span className="material-icons text-6xl md:text-8xl text-primary">forest</span>
                                </div>

                                {/* Branches/Connecting Lines */}
                                <div className="absolute top-0 left-1/2 w-1 h-20 bg-gradient-to-t from-primary to-transparent -translate-x-1/2 -translate-y-full"></div>
                                <div className="absolute bottom-0 left-1/2 w-1 h-20 bg-gradient-to-b from-primary to-transparent -translate-x-1/2 translate-y-full"></div>
                                <div className="absolute left-0 top-1/2 h-1 w-20 bg-gradient-to-l from-primary to-transparent -translate-y-1/2 -translate-x-full"></div>
                                <div className="absolute right-0 top-1/2 h-1 w-20 bg-gradient-to-r from-primary to-transparent -translate-y-1/2 translate-x-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SeedToTree;
