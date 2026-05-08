"use client"

import React from "react"
import { motion } from "framer-motion"
import { Sparkles, ArrowRight, BookOpen, Wand2, Download, Zap, CheckCircle2, ShieldCheck, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-slate-200/50 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold font-outfit tracking-tight">Lumina</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-primary transition-colors">Funcionalidades</a>
          <a href="#templates" className="hover:text-primary transition-colors">Plantillas</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Precios</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm">Iniciar Sesión</Button>
          </Link>
          <Link href="/dashboard">
            <Button size="sm" className="rounded-full px-6">Empezar Gratis</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-8">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-medium"
          >
            <Sparkles className="w-4 h-4" />
            <span>Nueva era de edición asistida por IA</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold font-outfit tracking-tighter leading-[1.1]"
          >
            Tus ideas, convertidas en <span className="text-primary italic">Ebooks Premium</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Escribe, diseña y exporta documentos digitales profesionales en minutos. 
            Con IA que entiende tu estilo y formato automático para Amazon KDP.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full px-10 gap-2 h-14 text-lg shadow-xl shadow-primary/20">
                Empieza a crear ahora <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="rounded-full px-10 h-14 text-lg">
              Ver Demo
            </Button>
          </motion.div>

          {/* Floating UI Elements Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative mt-20 max-w-5xl mx-auto"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-3xl blur opacity-20" />
            <div className="relative bg-white rounded-2xl border shadow-2xl overflow-hidden aspect-video flex">
              <div className="w-1/4 border-r bg-slate-50 p-4 space-y-4">
                <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse" />
                <div className="space-y-2">
                  <div className="h-2 w-full bg-slate-100 rounded" />
                  <div className="h-2 w-5/6 bg-slate-100 rounded" />
                  <div className="h-2 w-4/6 bg-slate-100 rounded" />
                </div>
              </div>
              <div className="flex-1 p-8 space-y-4 text-left">
                <div className="h-8 w-1/3 bg-slate-200 rounded mb-8" />
                <div className="space-y-3">
                  <div className="h-4 w-full bg-slate-100 rounded" />
                  <div className="h-4 w-full bg-slate-100 rounded" />
                  <div className="h-4 w-2/3 bg-slate-100 rounded" />
                </div>
              </div>
              <div className="w-1/4 border-l bg-slate-50 p-4">
                 <div className="h-32 w-full bg-primary/5 rounded-xl border border-primary/10 flex items-center justify-center">
                   <Sparkles className="w-8 h-8 text-primary/40" />
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-outfit">Todo lo que necesitas para publicar</h2>
            <p className="text-slate-500">Desde el primer borrador hasta el formato final de Amazon KDP.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Wand2}
              title="Editor Inteligente"
              desc="IA que expande tus ideas, corrige ortografía y mejora el tono de tu escritura automáticamente."
            />
            <FeatureCard 
              icon={BookOpen}
              title="Formato Editorial"
              desc="Aplica estilos profesionales, márgenes correctos y jerarquías visuales con un solo clic."
            />
            <FeatureCard 
              icon={Download}
              title="Exportación Multi-formato"
              desc="PDF, EPUB, DOCX y formato optimizado para Amazon KDP listo para subir."
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-12 opacity-50 grayscale">
          <div className="flex items-center gap-2 font-bold text-2xl">AMAZON KDP</div>
          <div className="flex items-center gap-2 font-bold text-2xl">ETSY</div>
          <div className="flex items-center gap-2 font-bold text-2xl">GUMROAD</div>
          <div className="flex items-center gap-2 font-bold text-2xl">STRIPE</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full -mr-48 -mt-48" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold font-outfit tracking-tight">¿Listo para publicar tu primer ebook?</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Únete a miles de autores que están creando contenido premium con Lumina.</p>
            <Link href="/dashboard">
              <Button size="lg" className="rounded-full px-12 h-16 text-xl bg-white text-slate-900 hover:bg-slate-100">
                Empezar Gratis Ahora
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 px-8 text-center text-slate-500 text-sm">
        <p>© 2024 Lumina Author. Hecho con ❤️ para autores independientes.</p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-primary/30 hover:shadow-xl transition-all group">
      <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-500 leading-relaxed">{desc}</p>
    </div>
  )
}
