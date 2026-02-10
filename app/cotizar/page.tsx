"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const steps = [
    { id: 1, title: "¿Qué necesitas?", progress: "20%" },
    { id: 2, title: "Tu Negocio", progress: "40%" },
    { id: 3, title: "Tus Preferencias", progress: "70%" },
    { id: 4, title: "Contacto", progress: "90%" },
];

interface FormData {
    solutionType: string;
    industry: string;
    objective: string;
    features: string[];
    name: string;
    email: string;
    whatsapp: string;
}

export default function CotizarPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<FormData>({
        solutionType: "",
        industry: "",
        objective: "",
        features: [],
        name: "",
        email: "",
        whatsapp: "",
    });

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 5));
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

    const handleSelectSolution = (type: string) => {
        setFormData({ ...formData, solutionType: type });
        nextStep();
    };

    if (currentStep === 5) {
        return (
            <main className="min-h-screen flex flex-col pt-20">
                <Navbar />
                <div className="flex-grow flex items-center justify-center p-6">
                    <div className="max-w-xl w-full glass p-12 rounded-[3rem] text-center border border-primary/20 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
                        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-primary/30">
                            <span className="material-icons text-primary text-4xl">check_circle</span>
                        </div>
                        <h1 className="text-4xl font-extrabold text-white mb-4">¡Solicitud Enviada!</h1>
                        <p className="text-white/60 text-lg mb-8">
                            Hemos recibido tu solicitud de cotización. Un experto se pondrá en contacto contigo en menos de 24 horas.
                        </p>
                        <button
                            onClick={() => (window.location.href = "/")}
                            className="px-10 py-4 bg-primary text-black font-black rounded-xl hover:scale-105 transition-transform"
                        >
                            Volver al Inicio
                        </button>
                    </div>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen flex flex-col pt-20 bg-[#0a0f14]">
            <Navbar />

            {/* Progress Bar */}
            <div className="max-w-7xl mx-auto w-full px-6 py-8">
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold uppercase tracking-widest text-primary">
                                Paso {currentStep} de 4
                            </span>
                            <h2 className="text-sm font-medium text-slate-300">
                                {steps.find((s) => s.id === currentStep)?.title}
                            </h2>
                        </div>
                        <span className="text-xs font-medium text-slate-500 italic">
                            {steps.find((s) => s.id === currentStep)?.progress} Completado
                        </span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary to-cyan-400 rounded-full transition-all duration-700 ease-out"
                            style={{ width: steps.find((s) => s.id === currentStep)?.progress }}
                        ></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-8">
                        {currentStep === 1 && (
                            <div className="space-y-10">
                                <div className="space-y-3">
                                    <h1 className="text-4xl font-extrabold tracking-tight text-white italic underline decoration-primary/30 decoration-8 underline-offset-4">
                                        ¿Qué vamos a construir?
                                    </h1>
                                    <p className="text-slate-400 text-lg">
                                        Selecciona el tipo de solución que mejor se adapte a tu idea o necesidad de negocio.
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { id: "web", title: "Pagina Web", icon: "language", desc: "La mejor forma de empezar a captar clientes y tener presencia profesional en internet." },
                                        { id: "saas", title: "Plataforma SaaS", icon: "cloud", desc: "Crea tu propio negocio digital donde miles de usuarios puedan registrarse y pagar por tu servicio." },
                                        { id: "complex", title: "Sistema Complejo Web", icon: "hub", desc: "Sistemas robustos a medida para controlar inventarios, personal y toda la operativa de tu empresa." },
                                        { id: "automation", title: "Automatización", icon: "bolt", desc: "Sincroniza tus herramientas, elimina tareas repetitivas y deja que el software trabaje solo." },
                                    ].map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => handleSelectSolution(item.title)}
                                            className="group p-6 glass rounded-2xl border-white/5 hover:border-primary/50 text-left transition-all hover:bg-white/5"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-black transition-colors">
                                                <span className="material-icons">{item.icon}</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                            <p className="text-sm text-white/40">{item.desc}</p>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {currentStep === 2 && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-3">
                                    <h1 className="text-4xl font-extrabold tracking-tight text-white">
                                        Industria y Objetivo
                                    </h1>
                                    <p className="text-slate-400 text-lg max-w-2xl">
                                        Cuéntanos un poco más sobre el entorno de tu empresa y lo que esperas lograr.
                                    </p>
                                </div>
                                <div className="space-y-8">
                                    <div className="space-y-4">
                                        <label className="block text-sm font-semibold text-slate-300 uppercase tracking-wider">
                                            ¿A qué industria pertenece tu empresa?
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={formData.industry}
                                                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-slate-200 appearance-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer"
                                            >
                                                <option value="">Selecciona una industria</option>
                                                <option value="finanzas">Finanzas & Banca</option>
                                                <option value="salud">Salud & Bienestar</option>
                                                <option value="comercio">Comercio & Ventas</option>
                                                <option value="logistica">Logística & Distribución</option>
                                                <option value="inmobiliaria">Inmobiliaria & Propiedades</option>
                                                <option value="educacion">Educación & Cursos</option>
                                                <option value="turismo">Turismo & Hotelería</option>
                                                <option value="industrial">Industrial & Construcción</option>
                                                <option value="servicios">Servicios Profesionales</option>
                                                <option value="gastronomia">Gastronomía & Restaurantes</option>
                                                <option value="marketing">Marketing & Publicidad</option>
                                                <option value="otra">Otra</option>
                                            </select>
                                            <span className="absolute right-5 top-1/2 -translate-y-1/2 material-icons text-slate-500 pointer-events-none">
                                                expand_more
                                            </span>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="block text-sm font-semibold text-slate-300 uppercase tracking-wider">
                                            Objetivo principal del proyecto
                                        </label>
                                        <textarea
                                            value={formData.objective}
                                            onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
                                            placeholder="Ej: Automatizar la gestión de inventarios y reducir los tiempos de respuesta..."
                                            rows={5}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-10 border-t border-white/10">
                                    <button
                                        onClick={prevStep}
                                        className="px-6 py-3 text-slate-500 font-semibold hover:text-white transition-colors flex items-center gap-2"
                                    >
                                        <span className="material-icons">arrow_back</span> Anterior
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        disabled={!formData.industry || !formData.objective}
                                        className="px-8 py-4 bg-primary text-black font-black rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform flex items-center gap-2"
                                    >
                                        Siguiente <span className="material-icons">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {currentStep === 3 && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-3">
                                    <h1 className="text-4xl font-extrabold tracking-tight text-white">
                                        Módulos y Funciones
                                    </h1>
                                    <p className="text-slate-400 text-lg">
                                        Define las capacidades técnicas que necesita tu sistema. <span className="text-primary/70 text-sm font-bold">(Puedes marcar varias opciones)</span>
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { id: "auth", title: "Cuentas de Usuario", icon: "lock", desc: "Perfiles, diferentes permisos y seguridad extra." },
                                        { id: "payments", title: "Cobros Online", icon: "payments", desc: "Acepta tarjetas, PayPal o MercadoPago en tu sistema." },
                                        { id: "ai", title: "Inteligencia Artificial", icon: "psychology", desc: "Automatiza respuestas o analiza datos con cerebros digitales." },
                                        { id: "dash", title: "Panel de Reportes", icon: "dashboard", desc: "Gráficas en tiempo real para ver cómo va tu negocio." },
                                        { id: "notifications", title: "Notificaciones", icon: "notifications", desc: "Envía correos o avisos al celular automáticamente." },
                                        { id: "custom_chat", title: "Chat / Mensajería", icon: "chat", desc: "Habla con tus clientes o equipo dentro de la plataforma." },
                                        { id: "unknown", title: "No lo sé todavía", icon: "help_outline", desc: "Prefiero conversarlo con un experto para que me asesore." },
                                    ].map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => {
                                                const exists = formData.features.includes(item.title);
                                                setFormData({
                                                    ...formData,
                                                    features: exists
                                                        ? formData.features.filter((f) => f !== item.title)
                                                        : [...formData.features, item.title],
                                                });
                                            }}
                                            className={`p-6 glass rounded-2xl border ${formData.features.includes(item.title)
                                                ? "border-primary bg-primary/5"
                                                : "border-white/5 hover:border-primary/30"
                                                } text-left transition-all`}
                                        >
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${formData.features.includes(item.title) ? "bg-primary text-black" : "bg-primary/10 text-primary"
                                                }`}>
                                                <span className="material-icons">{item.icon}</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                            <p className="text-sm text-white/40">{item.desc}</p>
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between pt-10 border-t border-white/10">
                                    <button
                                        onClick={prevStep}
                                        className="px-6 py-3 text-slate-500 font-semibold hover:text-white transition-colors flex items-center gap-2"
                                    >
                                        <span className="material-icons">arrow_back</span> Anterior
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        className="px-8 py-4 bg-primary text-black font-black rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                                    >
                                        Siguiente <span className="material-icons">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {currentStep === 4 && (
                            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-3">
                                    <h1 className="text-4xl font-extrabold tracking-tight text-white">
                                        Contacto Final
                                    </h1>
                                    <p className="text-slate-400 text-lg">
                                        Ya casi terminamos. Déjanos tus datos para enviarte la propuesta técnica detallada.
                                    </p>
                                </div>
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Nombre Completo</label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-primary outline-none transition-all"
                                                placeholder="Ej: Nicolás Delgado"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Email Corporativo</label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-primary outline-none transition-all"
                                                placeholder="nicolas@empresa.com"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">WhatsApp / Teléfono</label>
                                        <input
                                            type="text"
                                            value={formData.whatsapp}
                                            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-primary outline-none transition-all"
                                            placeholder="+54 9 11 ..."
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between pt-10 border-t border-white/10">
                                    <button
                                        onClick={prevStep}
                                        className="px-6 py-3 text-slate-500 font-semibold hover:text-white transition-colors flex items-center gap-2"
                                    >
                                        <span className="material-icons">arrow_back</span> Anterior
                                    </button>
                                    <button
                                        onClick={nextStep}
                                        disabled={!formData.name || !formData.email || !formData.whatsapp}
                                        className="px-12 py-5 bg-gradient-to-r from-primary to-cyan-500 text-black font-black text-xl rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                                    >
                                        Finalizar Cotización <span className="material-symbols-outlined font-bold">bolt</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <aside className="lg:col-span-4">
                        <div className="sticky top-24 glass rounded-3xl p-8 border-white/10 relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
                            <h2 className="text-xl font-bold mb-8 flex items-center gap-3 text-white">
                                <span className="material-icons text-primary">analytics</span>
                                Resumen del Proyecto
                            </h2>
                            <div className="space-y-6 relative z-10">
                                <div>
                                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-3">Tu Selección</span>
                                    <div className="space-y-3">
                                        {formData.solutionType ? (
                                            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 animate-in zoom-in-95 duration-300">
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                    <span className="material-icons text-sm">check_circle</span>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-white uppercase tracking-tight">Solución</p>
                                                    <p className="text-sm text-slate-400">{formData.solutionType}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <p className="text-sm text-slate-500 italic">No has seleccionado un tipo aún</p>
                                        )}
                                        {formData.industry && (
                                            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 animate-in zoom-in-95 duration-300">
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                    <span className="material-icons text-sm">business</span>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-white uppercase tracking-tight">Industria</p>
                                                    <p className="text-sm text-slate-400">{formData.industry}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-white/10">
                                    <div className="flex flex-col mb-4">
                                        <span className="text-sm font-medium text-slate-400 mb-1 italics">Inversión Estimada</span>
                                        <span className="text-3xl font-black text-white">desde $990*</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500 uppercase tracking-tighter leading-relaxed">
                                        *Presupuesto preliminar sujeto a confirmación técnica en base a los módulos seleccionados.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            <div className="mt-auto">
                <Footer />
            </div>
        </main>
    );
}
