"use client"

import React, { useState } from "react"
import { 
  ChevronLeft, 
  Layout, 
  Download, 
  Share2, 
  Type, 
  AlignLeft, 
  Table as TableIcon,
  CheckCircle2,
  Settings2,
  Search,
  BookOpen,
  MoreHorizontal,
  Eraser,
  RefreshCw,
  Palette
} from "lucide-react"
import { Button } from "@/components/ui/button"
import TiptapEditor from "@/components/editor/TiptapEditor"
import BookPreview from "@/components/editor/BookPreview"
import ExportModal from "@/components/editor/ExportModal"
import { useDocumentStore } from "@/store/useDocumentStore"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params)
  const { 
    title, setTitle, theme, setTheme, setContent, content,
    fontSize, setFontSize, fontFamily, setFontFamily, textColor, setTextColor
  } = useDocumentStore()
  
  const [activeSidebar, setActiveSidebar] = useState<'format' | 'settings'>('format')
  const [isExportOpen, setIsExportOpen] = useState(false)
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit')

  return (
    <div className="h-screen flex flex-col bg-slate-50 font-inter">
      {/* Header Premium */}
      <header className="h-16 border-b bg-white flex items-center justify-between px-6 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="rounded-full">
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex flex-col">
            <input 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="font-bold text-slate-800 bg-transparent border-none focus:ring-0 p-0 text-sm w-64"
              placeholder="Título del libro..."
            />
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Lumina Editor | Modo Escritura</span>
          </div>
        </div>

        <div className="flex items-center bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setViewMode('edit')}
            className={cn(
              "px-4 py-1.5 text-xs font-medium rounded-lg transition-all",
              viewMode === 'edit' ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-700"
            )}
          >
            Editor
          </button>
          <button 
            onClick={() => setViewMode('preview')}
            className={cn(
              "px-4 py-1.5 text-xs font-medium rounded-lg transition-all",
              viewMode === 'preview' ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-700"
            )}
          >
            Vista Previa
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="gap-2 text-slate-600">
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Compartir</span>
          </Button>
          <Button 
            onClick={() => setIsExportOpen(true)}
            className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 rounded-xl"
          >
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Document Structure (Left) - Manual only */}
        <aside className="w-64 border-r bg-white flex flex-col p-4 overflow-y-auto">
           <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Estructura del Libro</h3>
           <div className="space-y-1">
             {(() => {
                const headers = content.match(/<h2[^>]*>(.*?)<\/h2>/g)?.map(h => h.replace(/<[^>]*>/g, '')) || []
                if (headers.length === 0) return <p className="text-xs text-slate-400 italic p-2">Añade títulos H2 para ver la estructura</p>
                return headers.map((header, idx) => (
                  <StructureItem key={idx} label={header} />
                ))
             })()}
           </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-100">
          {viewMode === 'edit' ? (
            <div className="pt-8 pb-32">
              <TiptapEditor />
            </div>
          ) : (
            <BookPreview />
          )}
        </main>

        {/* Tools Panel (Right) */}
        <aside className="w-80 border-l bg-white flex flex-col z-10">
          <div className="flex border-b">
            <SidebarTab 
              active={activeSidebar === 'format'} 
              onClick={() => setActiveSidebar('format')}
              icon={Palette}
              label="Diseño"
            />
            <SidebarTab 
              active={activeSidebar === 'settings'} 
              onClick={() => setActiveSidebar('settings')}
              icon={Settings2}
              label="Ajustes"
            />
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait">
              {activeSidebar === 'format' && (
                <motion.div 
                  key="format"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="space-y-6"
                >
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold">Tema Editorial</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <ThemeCard name="Minimalista" active={theme === 'minimal'} onClick={() => setTheme('minimal')} />
                      <ThemeCard name="Corporativo" active={theme === 'corporate'} onClick={() => setTheme('corporate')} />
                      <ThemeCard name="Moderno" active={theme === 'modern'} onClick={() => setTheme('modern')} />
                      <ThemeCard name="Clásico" active={theme === 'classic'} onClick={() => setTheme('classic')} />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="text-sm font-semibold flex items-center gap-2">
                      <Type className="w-4 h-4" /> Tipografía del Libro
                    </h4>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Tamaño de letra</span>
                        <span>{fontSize}px</span>
                      </div>
                      <input 
                        type="range" min="12" max="32" step="1" 
                        value={fontSize} 
                        onChange={(e) => setFontSize(parseInt(e.target.value))}
                        className="w-full accent-primary h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-muted-foreground">Fuente</label>
                      <select 
                        value={fontFamily}
                        onChange={(e) => setFontFamily(e.target.value)}
                        className="w-full p-2 rounded-lg bg-slate-50 border text-sm focus:ring-2 focus:ring-primary/20 transition-all"
                      >
                        <option value="var(--font-lora), serif">Serif Elegante (Lora)</option>
                        <option value="var(--font-inter), sans-serif">Sans Limpio (Inter)</option>
                        <option value="var(--font-playfair), serif">Playfair (Clásico)</option>
                        <option value="var(--font-outfit), sans-serif">Outfit (Moderno)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs text-muted-foreground">Color de Tinta</label>
                      <div className="flex gap-2 flex-wrap">
                        {['#1e293b', '#000000', '#334155', '#475569'].map(color => (
                          <button 
                            key={color}
                            onClick={() => setTextColor(color)}
                            className={cn(
                              "w-6 h-6 rounded-full border border-slate-200 transition-all",
                              textColor === color ? "ring-2 ring-primary ring-offset-2 scale-110" : ""
                            )}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </div>

      <ExportModal 
        isOpen={isExportOpen} 
        onClose={() => setIsExportOpen(false)} 
        docTitle={title}
      />
    </div>
  )
}

function SidebarTab({ active, onClick, icon: Icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 flex flex-col items-center gap-1 py-3 transition-all relative",
        active ? "text-primary" : "text-slate-400 hover:text-slate-600"
      )}
    >
      <Icon className="w-5 h-5" />
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      {active && <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
    </button>
  )
}

function ThemeCard({ name, active, onClick }: { name: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-3 rounded-xl border text-left transition-all",
        active ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-slate-100 hover:border-slate-200"
      )}
    >
      <div className="h-12 bg-slate-100 rounded-lg mb-2 overflow-hidden flex items-center justify-center">
        <BookOpen className={cn("w-6 h-6", active ? "text-primary" : "text-slate-300")} />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-wider">{name}</p>
    </button>
  )
}

function StructureItem({ label }: { label: string }) {
  return (
    <div className="px-3 py-2 rounded-lg text-sm transition-all cursor-pointer flex items-center justify-between group text-slate-500 hover:bg-slate-50 hover:text-slate-700">
      <span className="truncate flex-1 font-medium">{label}</span>
      <MoreHorizontal className="w-3 h-3 opacity-0 group-hover:opacity-100 text-slate-400" />
    </div>
  )
}
