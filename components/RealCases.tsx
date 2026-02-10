import Link from "next/link";

const RealCases = () => {
    return (
        <section className="py-24 bg-[#080808]" id="resultados">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-16 text-center text-white">
                    Resultados <span className="text-primary">que hablan por sí solos</span>
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Sellflow */}
                    <div className="lg:col-span-7 group relative rounded-3xl overflow-hidden border border-white/5 bg-surface-dark p-8 md:p-12">
                        <div className="relative z-10 max-w-sm">
                            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4 block">
                                Crecimiento en Ventas
                            </span>
                            <h4 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">Sellflow</h4>
                            <p className="text-white/60 mb-8">
                                Ayudamos a esta empresa a vender en 5 canales a la vez sin errores de stock.
                                Ahorraron 20 horas semanales de trabajo manual.
                            </p>
                            <Link
                                className="inline-flex items-center gap-2 font-bold text-primary group-hover:gap-4 transition-all"
                                href="/casos"
                            >
                                Ver Cómo lo Logramos <span className="material-icons">arrow_forward</span>
                            </Link>
                        </div>
                        <div className="mt-12 lg:absolute lg:mt-0 lg:bottom-0 lg:right-0 lg:w-1/2 translate-y-6 translate-x-6 group-hover:translate-y-0 group-hover:translate-x-0 transition-transform">
                            <img
                                alt="Sellflow Mockup"
                                className="rounded-tl-2xl shadow-2xl border-l border-t border-white/10"
                                src="/sellflow.png"
                            />
                        </div>
                    </div>
                    {/* Miami Cars */}
                    <div className="lg:col-span-5 group relative rounded-3xl overflow-hidden border border-white/5 bg-surface-dark p-8 md:p-12">
                        <div className="relative z-10">
                            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4 block">
                                Eficiencia Operativa
                            </span>
                            <h4 className="text-3xl font-extrabold mb-4 text-white">Miami Cars</h4>
                            <p className="text-white/60 mb-8">
                                Triplicaron sus reservas online en 6 meses gracias a un sistema de pagos automático y fácil de usar.
                            </p>
                        </div>
                        <div className="relative h-64 overflow-hidden rounded-2xl">
                            <img
                                alt="Miami Cars App"
                                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                                src="/miamicars.png"
                            />
                        </div>
                    </div>
                    {/* Tool Control */}
                    <div className="lg:col-span-12 group relative rounded-3xl overflow-hidden border border-white/5 bg-surface-dark p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4 block">
                                Cuidado de Activos
                            </span>
                            <h4 className="text-4xl font-extrabold mb-6 text-white">Gestor de maquinarias y herramientas</h4>
                            <p className="text-xl text-white/60 mb-8 max-w-xl">
                                Eliminamos la pérdida de herramientas en obra.
                                Recuperaron el control total de su inventario y ahorraron un 40% anual en reposiciones.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white uppercase tracking-widest">
                                    Control Total
                                </span>
                                <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white uppercase tracking-widest">
                                    Ahorro Garantizado
                                </span>
                            </div>
                        </div>
                        <div className="flex-1 w-full">
                            <div className="glass rounded-2xl p-4 border border-white/10">
                                <img
                                    alt="Tool Control Interface"
                                    className="w-full h-64 object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all"
                                    src="/herramientas.jpeg"
                                />
                            </div>
                        </div>
                    </div>
                    {/* StockMech */}
                    <div className="lg:col-span-12 group relative rounded-3xl overflow-hidden border border-white/5 bg-surface-dark p-8 md:p-12 flex flex-col md:flex-row-reverse items-center gap-12">
                        <div className="flex-1">
                            <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4 block">
                                Logística de Eventos Masivos
                            </span>
                            <h4 className="text-4xl font-extrabold mb-6 text-white">StockMech</h4>
                            <p className="text-xl text-white/60 mb-8 max-w-xl">
                                Gestión de stock para merchandising en estadios, utilizado por <strong>Chayanne, Ricardo Arjona, Don Omar y Luis Miguel</strong>.
                                Permite controlar ventas en tiempo real en múltiples puntos y generar reportes financieros al instante.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white uppercase tracking-widest">
                                    Ventas en Estadios
                                </span>
                                <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white uppercase tracking-widest">
                                    Reportes en Vivo
                                </span>
                            </div>
                        </div>
                        <div className="flex-1 w-full">
                            <div className="glass rounded-2xl p-4 border border-white/10">
                                <img
                                    alt="StockMech Dashboard"
                                    className="w-full h-80 object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all hover:scale-[1.02] duration-500"
                                    src="/stockmerch.jpeg"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RealCases;
