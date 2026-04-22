/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Instagram, 
  MessageCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Maximize2, 
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { GALLERY_IMAGES, WHATSAPP_LINK, PHONE, LOCATION, DOMAIN_NAME } from "./constants";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#sobre" },
    { name: "Galeria", href: "#galeria" },
    { name: "Diferenciais", href: "#beneficios" },
    { name: "Contato", href: WHATSAPP_LINK, external: true },
  ];

  const benefits = [
    {
      title: "Conforto Térmico",
      desc: "Mantém a temperatura agradável o ano todo, ideal para ambientes internos.",
      icon: <Maximize2 className="w-6 h-6 text-brand-primary" />
    },
    {
      title: "Resistência a Água",
      desc: "Diferente da madeira tradicional, o vinílico é resistente e fácil de limpar.",
      icon: <ShieldCheck className="w-6 h-6 text-brand-primary" />
    },
    {
      title: "Instalação Rápida",
      desc: "Ambientes prontos em tempo recorde, sem sujeira ou barulho excessivo.",
      icon: <Clock className="w-6 h-6 text-brand-primary" />
    }
  ];

  return (
    <div id="home" className="flex flex-col min-h-screen text-slate-800 bg-brand-background selection:bg-brand-primary/20">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/98 backdrop-blur-md shadow-lg py-3 border-b border-brand-border' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-4 group">
            <div className={`w-12 h-12 flex items-center justify-center rounded-xl font-black text-2xl transition-all duration-300 transform group-hover:rotate-12 ${isScrolled ? 'bg-brand-primary text-white shadow-xl shadow-brand-primary/20' : 'bg-white text-slate-900 shadow-xl'}`}>
              N
            </div>
            <div className="flex flex-col -space-y-1">
              <span className={`text-2xl font-black tracking-tighter transition-colors ${isScrolled ? 'text-slate-900' : 'text-white'}`}>NMV</span>
              <span className={`text-sm font-light uppercase tracking-[0.3em] transition-colors ${isScrolled ? 'text-brand-primary' : 'text-brand-secondary'}`}>Decor</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12 lg:gap-16">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`text-xs font-bold uppercase tracking-wider transition-all hover:text-brand-primary ${isScrolled ? 'text-slate-500' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20"
            >
              Falar pelo WhatsApp
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className={isScrolled ? 'text-slate-800' : 'text-white'} /> : <Menu className={isScrolled ? 'text-slate-800' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-10 flex flex-col items-center gap-6 border-t border-brand-border"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-xs font-black uppercase tracking-widest text-slate-800 hover:text-brand-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              className="bg-green-600 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest"
              onClick={() => setIsMenuOpen(false)}
            >
              WhatsApp
            </a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src={GALLERY_IMAGES[25]} 
            alt="Pisos Vinílicos Luxo" 
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-900/60 to-transparent" />
        </div>

        <motion.div 
          style={{ opacity, scale }}
          className="container mx-auto px-10 relative z-10 text-white"
        >
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-3 py-1 bg-brand-primary text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8"
            >
              Design de Alta Performance
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-8xl font-black leading-[1.05] mb-8 tracking-tighter"
            >
              Transformamos <br />
              <span className="text-brand-secondary">Seu Ambiente.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl font-light italic"
            >
              Sediada em Nova Iguaçu (RJ), a NMV Decor entrega perfeição e durabilidade em cada m² para projetos em todo o Brasil.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 px-10 py-5 bg-white text-slate-900 rounded-lg font-bold text-sm tracking-tight transition-all transform hover:scale-105 shadow-2xl shadow-white/10"
              >
                Solicitar Orçamento
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#galeria"
                className="flex items-center justify-center px-10 py-5 bg-transparent text-white border border-white/30 rounded-lg font-bold text-sm tracking-tight transition-all hover:bg-white/10"
              >
                Explorar Portfólio
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Highlights Bar */}
      <section className="bg-white py-12 border-b border-brand-border h-24 flex items-center">
        <div className="container mx-auto px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Projetos", value: "+500" },
              { label: "Anos de Experiência", value: "+10" },
              { label: "Clientes Satisfeitos", value: "100%" },
              { label: "Cidades Atendidas", value: "+100" }
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left md:border-l border-brand-border md:pl-8 first:border-0 first:pl-0">
                <div className="text-2xl font-black text-slate-800">{stat.value}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-32 bg-white">
        <div className="container mx-auto px-10">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <motion.div {...fadeInUp} className="lg:w-5/12 relative">
              <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border-8 border-slate-50">
                <img src={GALLERY_IMAGES[40]} alt="NMV Decor Trabalho" className="w-full aspect-[4/5] object-cover" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-primary rounded-lg -z-0" />
            </motion.div>

            <motion.div {...fadeInUp} className="lg:w-7/12">
              <span className="text-brand-primary font-black tracking-[0.4em] text-[10px] uppercase mb-6 block">Institucional</span>
              <h2 className="text-5xl md:text-6xl font-black mb-10 leading-[1.1] tracking-tighter">
                Transformando ambientes <br /><span className="text-slate-400 font-light">há mais de uma década.</span>
              </h2>
              <div className="space-y-8 text-slate-500 leading-relaxed text-lg font-light">
                <p>
                  A <strong className="text-slate-800 font-bold">NMV Decor</strong> nasceu com a missão de elevar o padrão das instalações de pisos vinílicos no Brasil. Com sede em Nova Iguaçu - RJ, evoluímos de uma operação local para uma referência nacional.
                </p>
                <div className="grid sm:grid-cols-2 gap-8 py-4">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest border-l-2 border-brand-primary pl-3 text-slate-800">Expertise</h4>
                    <p className="text-sm">Trabalhamos com os melhores fornecedores para garantir que cada m² seja uma obra de arte.</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest border-l-2 border-brand-primary pl-3 text-slate-800">Logística</h4>
                    <p className="text-sm">Atendimento em todo o território nacional, com precisão técnica e cronograma rigoroso.</p>
                  </div>
                </div>
              </div>

              {/* Mini Testimonial from the design */}
              <div className="mt-12 bg-slate-50 p-8 rounded-xl border border-brand-border">
                <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Feedback Recente</p>
                <div className="space-y-4">
                  <div className="text-sm">
                    <p className="italic text-slate-600">"Trabalho impecável! O piso mudou completamente minha sala. Super recomendo a NMV."</p>
                    <p className="font-bold mt-2 text-slate-800">— Ricardo S., Rio de Janeiro</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-32 bg-slate-50 border-y border-brand-border">
        <div className="container mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">Eficiência e Estética.</h2>
              <p className="text-slate-500 font-light">Soluções inteligentes para projetos que demandam alta durabilidade e acabamento refinado.</p>
            </div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
              Resultados de excelência
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {benefits.map((benefit, i) => (
              <motion.div 
                key={benefit.title}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-12 rounded-lg border border-brand-border hover:border-brand-primary transition-all group"
              >
                <div className="w-12 h-12 text-brand-primary mb-10 transform group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-4">{benefit.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-light">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-32 bg-white">
        <div className="container mx-auto px-10">
          <div className="flex justify-between items-end mb-16 px-2">
            <div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Galeria <span className="text-slate-300 font-light italic">Real</span></h2>
              <p className="text-slate-400 text-sm uppercase tracking-widest font-medium">Exibindo projetos finalizados</p>
            </div>
            <span className="hidden md:block text-[10px] font-black text-slate-300 uppercase tracking-widest">PROJETOS SELECIONADOS</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {GALLERY_IMAGES.slice(0, 16).map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.1 }}
                className="relative aspect-square overflow-hidden rounded-xl border border-brand-border shadow-sm group"
              >
                <img 
                  src={img} 
                  alt={`Projeto NMV Decor ${i}`} 
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[40%] hover:grayscale-0 transition-all duration-700 hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <a 
              href={WHATSAPP_LINK}
              className="text-xs font-black uppercase tracking-[0.3em] text-brand-primary border-b-2 border-brand-primary pb-2 hover:text-slate-800 hover:border-slate-800 transition-all"
            >
              Ver mais projetos no Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Footer Section - Design Palette */}
      <section className="bg-slate-900 py-32 text-white relative overflow-hidden">
        <div className="container mx-auto px-10 relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-none">
              Pronto para o <br /><span className="text-brand-primary">Próximo Nível?</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center rounded-full">
                  <MessageCircle className="w-6 h-6 text-brand-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Falar Agora</p>
                  <p className="text-lg font-bold">{PHONE}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 flex items-center justify-center rounded-full">
                  <Instagram className="w-6 h-6 text-brand-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Siga-nos</p>
                  <p className="text-lg font-bold">@instalacao_de_pisosvinilicos</p>
                </div>
              </div>
            </div>
          </div>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-12 py-6 bg-brand-primary text-white font-black uppercase tracking-[0.2em] text-sm rounded-lg hover:bg-white hover:text-slate-900 transition-all shadow-2xl"
          >
            Começar Meu Projeto
          </a>
        </div>
      </section>

      <footer className="bg-white border-t border-brand-border py-8 px-10 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 uppercase tracking-[0.3em] font-black space-y-4 md:space-y-0">
        <span>&copy; {new Date().getFullYear()} NMV DECOR - Todos os direitos reservados</span>
        <span className="text-slate-300">Nova Iguaçu - RJ e Todo Brasil</span>
        <span className="text-slate-800">Excelência em Revestimentos</span>
      </footer>

      {/* Floating Action Button */}
      <motion.a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-10 right-10 z-50 p-5 bg-green-600 text-white rounded-full shadow-2xl hover:scale-110 transition-transform shadow-green-600/30 group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-6 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap">
          Solicite Orçamento!
        </span>
      </motion.a>
    </div>
  );
}
