import Link from "next/link";

const FinalCTA = () => {
    return (
        <section className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="relative rounded-[3rem] overflow-hidden bg-primary p-12 md:p-24 text-center">
                    <div className="absolute top-0 right-0 p-12 opacity-20">
                        <span className="material-icons text-[200px] text-black">timer</span>
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-black text-4xl md:text-7xl font-black tracking-tighter mb-8 leading-none">
                            ¿Cuánto dinero estás <br />
                            perdiendo por <span className="bg-black text-primary px-4 uppercase">procesos lentos?</span>
                        </h2>
                        <p className="text-black/80 text-xl font-medium mb-12 max-w-xl mx-auto">
                            No dejes que tu competencia te gane por tener mejor tecnología.
                            Hagamos tu negocio más rentable hoy mismo.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/cotizar"
                                className="w-full sm:w-auto bg-black text-white px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 transition-transform"
                            >
                                Calcular mi Posible Ahorro
                            </Link>
                            <a
                                href="https://wa.me/17862881850?text=Hola!%20Quiero%20hacerte%20una%20consulta%20directa%20sobre%20mi%20proyecto."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto border-2 border-black/20 text-black px-12 py-6 rounded-2xl font-black text-xl hover:bg-black/5 transition-all text-center flex items-center justify-center gap-2"
                            >
                                <span className="material-icons">chat</span> Chat Directo
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
