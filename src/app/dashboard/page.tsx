"use client"

import React from "react"
import { Plus, Book, Clock, Folder, Settings, Search, MoreHorizontal, FileText, LayoutTemplate, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"

const RECENT_PROJECTS = [
  { id: 1, title: "Guía Maestra de IA 2024", type: "Ebook", lastEdited: "Hace 2 horas", color: "bg-blue-500" },
  { id: 2, title: "Planner Emprendedor", type: "Planner", lastEdited: "Ayer", color: "bg-purple-500" },
  { id: 3, title: "Finanzas Personales 101", type: "Workbook", lastEdited: "Hace 3 días", color: "bg-emerald-500" },
]

const TEMPLATES = [
  { name: "Ebook Moderno", icon: Book, desc: "Ideal para guías y libros." },
  { name: "Planner Diario", icon: LayoutTemplate, desc: "Organización y productividad." },
  { name: "Curso Digital", icon: Zap, desc: "Contenido educativo estructurado." },
]

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-slate-50/50">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold font-outfit tracking-tight">Lumina</span>
        </div>

        <nav className="flex flex-col gap-2">
          <SidebarLink icon={FileText} label="Proyectos" active />
          <SidebarLink icon={LayoutTemplate} label="Plantillas" />
          <SidebarLink icon={Folder} label="Carpetas" />
          <SidebarLink icon={Clock} label="Recientes" />
        </nav>

        <div className="mt-auto">
          <SidebarLink icon={Settings} label="Configuración" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b bg-white/50 backdrop-blur-sm flex items-center justify-between px-8">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Buscar proyectos..." 
              className="w-full bg-slate-100 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">Mejorar Plan</Button>
            <div className="w-8 h-8 rounded-full bg-slate-200 border" />
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="flex-1 overflow-y-auto p-8 max-w-7xl mx-auto w-full space-y-12">
          {/* Welcome Section */}
          <section className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-bold font-outfit">Hola, Andrés</h1>
              <p className="text-muted-foreground mt-1">¿Qué vamos a crear hoy?</p>
            </div>
            <Link href="/editor/new">
              <Button size="lg" className="rounded-full gap-2 px-8">
                <Plus className="w-5 h-5" />
                Nuevo Documento
              </Button>
            </Link>
          </section>

          {/* Quick Templates */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Empieza con una plantilla</h2>
            <div className="grid grid-cols-3 gap-6">
              {TEMPLATES.map((tmpl) => (
                <Card key={tmpl.name} className="group cursor-pointer hover:border-primary/50 transition-all border-dashed bg-transparent">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white border group-hover:bg-primary/5 transition-colors">
                      <tmpl.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{tmpl.name}</h3>
                      <p className="text-sm text-muted-foreground">{tmpl.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Recent Projects */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-outfit">Proyectos recientes</h2>
              <Button variant="ghost" size="sm">Ver todos</Button>
            </div>
            <div className="grid grid-cols-3 gap-8">
              {RECENT_PROJECTS.map((project, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={project.id}
                >
                  <Link href={`/editor/${project.id}`}>
                    <Card className="overflow-hidden group cursor-pointer border-none shadow-sm hover:shadow-xl transition-all duration-300">
                      <div className={cn("h-40 relative flex items-center justify-center overflow-hidden", project.color)}>
                         <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                         <FileText className="w-16 h-16 text-white/40 group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <CardContent className="p-5 bg-white">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{project.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs px-2 py-0.5 bg-slate-100 rounded-full font-medium">{project.type}</span>
                              <span className="text-xs text-muted-foreground">Editado {project.lastEdited}</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

function SidebarLink({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <button className={cn(
      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all w-full",
      active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-slate-100 hover:text-foreground"
    )}>
      <Icon className="w-4 h-4" />
      {label}
    </button>
  )
}
