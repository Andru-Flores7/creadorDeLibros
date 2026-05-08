"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Sparkles, Plus, Check, RefreshCw, ListOrdered } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAI } from "@/hooks/useAI"

interface ChapterGeneratorModalProps {
  isOpen: boolean
  onClose: () => void
  onAccept: (chapters: string[]) => void
}

export default function ChapterGeneratorModal({ isOpen, onClose, onAccept }: ChapterGeneratorModalProps) {
  const [mode, setMode] = useState<'suggest' | 'import'>('suggest')
  const [idea, setIdea] = useState("")
  const [indexText, setIndexText] = useState("")
  const [writeContent, setWriteContent] = useState(true)
  const { generateFromIndex, isLoading } = useAI()
  const [generatedChapters, setGeneratedChapters] = useState<string[]>([])

  const handleGenerate = async () => {
    if (mode === 'import') {
      if (!indexText) return
      await generateFromIndex(indexText, writeContent)
      onClose()
      return
    }

    if (!idea) return
    // Simulated AI call for suggestion
    setTimeout(() => {
      setGeneratedChapters([
        "Introducción: El problema del sistema actual",
        "Capítulo 1: Fundamentos de la solución",
        "Capítulo 2: Estrategias avanzadas para el éxito",
        "Capítulo 3: Casos de estudio reales",
        "Conclusión: El camino a seguir"
      ])
    }, 1000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl z-[101] overflow-hidden border"
          >
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold font-outfit">Arquitecto de Libros</h2>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                  onClick={() => setMode('suggest')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'suggest' ? "bg-white shadow-sm" : "text-slate-500"}`}
                >
                  Sugerir Estructura
                </button>
                <button 
                  onClick={() => setMode('import')}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode === 'import' ? "bg-white shadow-sm" : "text-slate-500"}`}
                >
                  Usar mi Índice
                </button>
              </div>

              <div className="space-y-4">
                {mode === 'suggest' ? (
                  <>
                    <p className="text-sm text-muted-foreground">Describe tu idea y crearemos un índice por ti.</p>
                    <textarea 
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      placeholder="Ej: Un libro sobre meditación para programadores..."
                      className="w-full h-24 p-4 rounded-2xl bg-slate-50 border-slate-100 focus:ring-primary/20 focus:border-primary transition-all resize-none text-sm"
                    />
                  </>
                ) : (
                  <>
                    <p className="text-sm text-muted-foreground">Pega tu índice (un capítulo por línea).</p>
                    <textarea 
                      value={indexText}
                      onChange={(e) => setIndexText(e.target.value)}
                      placeholder="Introducción&#10;Capítulo 1: El Inicio&#10;Capítulo 2: Desarrollo..."
                      className="w-full h-40 p-4 rounded-2xl bg-slate-50 border-slate-100 focus:ring-primary/20 focus:border-primary transition-all resize-none text-sm"
                    />
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={writeContent} 
                        onChange={(e) => setWriteContent(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">Redactar contenido base automáticamente</span>
                    </label>
                  </>
                )}

                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading}
                  className="w-full h-12 rounded-xl gap-2 shadow-lg shadow-primary/20"
                >
                  {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {mode === 'import' ? "Generar Libro desde Índice" : "Generar Sugerencia"}
                </Button>
              </div>

              {mode === 'suggest' && generatedChapters.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 pt-4 border-t"
                >
                  <h3 className="text-sm font-bold flex items-center gap-2">
                    <ListOrdered className="w-4 h-4 text-primary" /> Estructura Sugerida
                  </h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                    {generatedChapters.map((chapter, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-xs font-bold text-primary w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">{idx + 1}</span>
                        <span className="text-sm font-medium flex-1">{chapter}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setGeneratedChapters([])}>Descartar</Button>
                    <Button className="flex-1 rounded-xl gap-2" onClick={() => onAccept(generatedChapters)}>
                      <Check className="w-4 h-4" /> Aplicar Estructura
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
