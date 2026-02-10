import Link from "next/link";

const Footer = () => {
    return (
        <footer className="py-20 border-t border-white/5 bg-background-dark">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center mb-8">
                            <img
                                src="/logo.png"
                                alt="Software Factory Logo"
                                className="h-14 w-auto object-contain"
                            />
                        </div>
                        <p className="text-white/40 text-sm leading-relaxed">
                            Acompañamos a dueños de negocios a recuperar su tiempo y aumentar su plata mediante herramientas inteligentes y fáciles de usar.
                        </p>
                    </div>
                    <div>
                        <h6 className="font-bold mb-6 text-white">Lo que necesitas</h6>
                        <ul className="space-y-4 text-sm text-white/50">
                            <li>
                                <a className="hover:text-primary transition-colors" href="#ahorro-tiempo">
                                    Cómo ahorrar tiempo
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#resultados">
                                    Casos de Éxito
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#paso-a-paso">
                                    Nuestro Método
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="/cotizar">
                                    Cotizar Mi Idea
                                </a>
                            </li>
                            <li>
                                <a
                                    className="hover:text-primary transition-colors flex items-center gap-2"
                                    href="https://wa.me/17862881850?text=Hola!%20Te%20contacto%20desde%20el%20sitio%20web."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <span className="material-icons text-xs">chat</span> WhatsApp Directo
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h6 className="font-bold mb-6 text-white">Legal</h6>
                        <ul className="space-y-4 text-sm text-white/50">
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Privacidad
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Términos
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Cookies
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h6 className="font-bold mb-6 text-white">Newsletter</h6>
                        <div className="flex gap-2 p-1 glass rounded-xl border border-white/10">
                            <input
                                className="bg-transparent border-none focus:ring-0 text-sm flex-1 px-4 text-white"
                                placeholder="tu@email.com"
                                type="email"
                            />
                            <button className="bg-primary text-black p-2 rounded-lg">
                                <span className="material-icons text-sm">send</span>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-xs text-white/30 uppercase tracking-widest font-bold">
                    <p>© 2024 Software Factory. Todos los derechos reservados.</p>
                    <div className="flex gap-8 mt-6 md:mt-0">
                        <a className="hover:text-primary" href="#">
                            LinkedIn
                        </a>
                        <a className="hover:text-primary" href="#">
                            GitHub
                        </a>
                        <a className="hover:text-primary" href="#">
                            X (Twitter)
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
