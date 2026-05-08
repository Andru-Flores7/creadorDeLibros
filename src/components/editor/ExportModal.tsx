"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, FileText, Download, CheckCircle2, Zap, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDocumentStore } from "@/store/useDocumentStore"
import { exportDocument, ExportFormat } from "@/lib/exportUtils"

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
  docTitle: string
}

export default function ExportModal({ isOpen, onClose, docTitle }: ExportModalProps) {
  const { content, theme, fontSize, fontFamily, textColor } = useDocumentStore()
  const [isExporting, setIsExporting] = useState(false)
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('pdf-digital')

  const formats = [
    { id: 'pdf-digital' as ExportFormat, name: "PDF Profesional", desc: "Ideal para lectura digital y envío por email.", icon: FileText, color: "text-red-500" },
    { id: 'pdf-physical' as ExportFormat, name: "Libro Físico (Amazon KDP)", desc: "Formato 6x9 optimizado para impresión.", icon: Zap, color: "text-orange-500" },
    { id: 'epub' as ExportFormat, name: "EPUB Universal", desc: "Compatible con Apple Books, Kindle y más.", icon: Download, color: "text-blue-500" },
    { id: 'docx' as ExportFormat, name: "Microsoft Word (DOCX)", desc: "Para ediciones manuales adicionales.", icon: FileText, color: "text-indigo-500" },
  ]

  const handleExport = async () => {
    setIsExporting(true)
    try {
      await exportDocument(selectedFormat, { 
        title: docTitle, 
        content, 
        theme,
        fontSize,
        fontFamily,
        textColor
      })
      // If it's a mock or failure, the utility handles it
    } catch (error) {
      console.error("Export failed:", error)
    } finally {
      setIsExporting(false)
      if (selectedFormat.includes('pdf')) onClose()
    }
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
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-[2rem] shadow-2xl z-[101] overflow-hidden"
          >
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-outfit">Exportar Documento</h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-sm text-muted-foreground mb-1">Archivo seleccionado:</p>
                <p className="font-semibold">{docTitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {formats.map((format) => (
                  <button 
                    key={format.id}
                    onClick={() => setSelectedFormat(format.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all text-left group ${
                      selectedFormat === format.id 
                        ? 'border-primary bg-primary/5 ring-1 ring-primary/20' 
                        : 'border-slate-100 hover:border-primary/30 hover:bg-primary/5'
                    }`}
                  >
                    <div className="p-3 rounded-xl bg-white border shadow-sm group-hover:scale-110 transition-transform">
                      <format.icon className={`w-6 h-6 ${format.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold">{format.name}</p>
                      <p className="text-xs text-muted-foreground">{format.desc}</p>
                    </div>
                    {selectedFormat === format.id && (
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    )}
                  </button>
                ))}
              </div>

              <Button 
                onClick={handleExport}
                disabled={isExporting}
                className="w-full h-14 rounded-2xl text-lg font-bold gap-2 shadow-xl shadow-primary/20"
              >
                {isExporting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Procesando...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" /> Generar y Descargar
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
