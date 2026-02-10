import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const cases = [
    {
        tag: "Ventas Masivas",
        title: "Sellflow",
        img: "/sellflow.png",
        problem: "Perdían ventas porque su stock no coincidía entre el depósito y la web.",
        solution: "Un sistema automático que conecta todo y avisa antes de que algo falte.",
        result: "Venden un 35% más y su equipo ya no tiene que contar cajas a mano.",
        icons: ["sync_alt", "query_stats", "trending_up"],
    },
    {
        tag: "Alquileres de Lujo",
        title: "Miami Cars",
        img: "/miamicars.png",
        problem: "Pasaban el día en el teléfono anotando reservas y cobrando por transferencias lentas.",
        solution: "App personalizada donde el cliente elige, reserva y paga en 1 minuto.",
        result: "Triplicaron sus ingresos y ahora operan en 3 países desde una misma pantalla.",
        icons: ["payments", "public", "devices"],
    },
    {
        tag: "Control Industrial",
        title: "Gestor de maquinarias y herramientas",
        img: "/herramientas.jpeg",
        problem: "Las herramientas desaparecían en las obras, costando miles de dólares al año.",
        solution: "Sensores inteligentes que saben exactamente dónde está cada equipo.",
        result: "Redujeron las pérdidas en un 90%. El sistema se pagó solo en 3 meses.",
        icons: ["location_on", "inventory", "security"],
    },
    {
        tag: "Eventos Masivos",
        title: "StockMech",
        img: "/stockmerch.jpeg",
        problem: "Dificultad para controlar el stock de merchandising vendido por múltiples puntos en estadios gigantes.",
        solution: "Sistema centralizado sincronizado en tiempo real utilizado por Chayanne, Ricardo Arjona, Don Omar y Luis Miguel.",
        result: "Control total de ventas y reportes financieros automáticos al terminar cada show.",
        icons: ["stadium", "receipt_long", "star"],
    },
];

export default function CasosPage() {
    return (
        <main className="min-h-screen bg-[#0a0f0d]">
            <Navbar />

            <section className="py-24 px-6 lg:px-24 bg-gradient-to-b from-[#0a0f0d] to-black pt-32">
                <div className="max-w-7xl mx-auto mb-20 text-center lg:text-left">
                    <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-6 text-white">
                        Historias de <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-400">Éxito Real</span>
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                        No hacemos solo tecnología. Creamos herramientas que hacen que tu negocio sea más rentable y fácil de manejar.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                    {cases.map((c, i) => (
                        <div key={i} className="group bg-surface-dark border border-white/10 rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-500 flex flex-col shadow-2xl">
                            <div className="p-8 pb-0">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 mb-2 block">{c.tag}</span>
                                <h3 className="text-3xl font-bold mb-6 text-white">{c.title}</h3>
                            </div>
                            <div className="px-6 mb-8 relative">
                                <div className="bg-[#1a1f1c] rounded-t-xl p-2 border-t border-x border-white/5 overflow-hidden">
                                    <div className="bg-black/40 rounded-t-lg p-2 pb-0">
                                        <img alt={c.title} className="w-full rounded-t-sm opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-700 h-48 object-cover" src={c.img} />
                                    </div>
                                </div>
                            </div>
                            <div className="px-8 space-y-5 mb-8">
                                <div className="flex items-start gap-4">
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
                                    <p className="text-sm leading-relaxed text-slate-300">
                                        <strong className="text-cyan-400 font-semibold block mb-0.5 uppercase text-[10px] tracking-wider">El Problema</strong>
                                        {c.problem}
                                    </p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0 shadow-[0_0_8px_rgba(19,236,109,0.8)]"></span>
                                    <p className="text-sm leading-relaxed text-slate-300">
                                        <strong className="text-primary font-semibold block mb-0.5 uppercase text-[10px] tracking-wider">Nuestra Solución</strong>
                                        {c.solution}
                                    </p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0"></span>
                                    <p className="text-sm leading-relaxed text-slate-300">
                                        <strong className="text-white font-semibold block mb-0.5 uppercase text-[10px] tracking-wider">El Resultado</strong>
                                        {c.result}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-auto p-8 pt-0">
                                <div className="flex gap-4 mb-8 pt-6 border-t border-white/5">
                                    {c.icons.map((icon, idx) => (
                                        <span key={idx} className="material-icons text-primary text-xl opacity-70">{icon}</span>
                                    ))}
                                </div>
                                <button className="w-full py-4 px-4 rounded-lg bg-white/5 border border-white/10 text-white font-semibold hover:bg-primary hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                                    Leer historia completa
                                    <span className="material-icons text-sm group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 text-center">
                    <p className="text-slate-500 mb-8 font-medium italic underline decoration-primary/20 decoration-4 underline-offset-4">// TU NEGOCIO PUEDE SER EL PRÓXIMO EN CRECER</p>
                    <a className="inline-flex items-center justify-center px-10 py-5 bg-primary text-black font-black rounded-full shadow-[0_10px_40px_rgba(19,236,109,0.2)] hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 uppercase tracking-wider text-sm" href="/cotizar">
                        Consultar sobre mi negocio
                    </a>
                </div>
            </section>

            <Footer />
            <FloatingWhatsApp />
        </main>
    );
}
