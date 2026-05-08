"use client"

import React from "react"
import { useDocumentStore } from "@/store/useDocumentStore"
import { cn } from "@/lib/utils"

export default function BookPreview() {
  const { content, title, theme, fontSize, fontFamily, textColor } = useDocumentStore()

  const themeFonts: Record<string, string> = {
    minimal: "font-sans",
    corporate: "font-serif",
    modern: "font-outfit",
    classic: "font-serif",
  }

  return (
    <div className="flex flex-col items-center gap-12 py-12 bg-slate-200 min-h-full overflow-y-auto">
      {/* Page 1: Cover (Simplified) */}
      <div className={cn(
        "bg-white shadow-2xl w-[152.4mm] h-[228.6mm] flex flex-col items-center justify-center p-20 text-center relative overflow-hidden",
        themeFonts[theme]
      )} style={{ fontFamily: fontFamily, color: textColor }}>
        <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
        <h1 className="text-4xl font-bold mb-4">{title || "Sin Título"}</h1>
        <p className="text-slate-400 uppercase tracking-[0.2em] text-sm">Lumina Author Edition</p>
        <div className="mt-auto opacity-20 italic text-xs">Página de Portada Generada por Lumina</div>
      </div>

      {/* Page 2+: Content Pages (Simulated as one continuous column but with page indicators) */}
      <div className={cn(
        "bg-white shadow-2xl w-[152.4mm] min-h-[228.6mm] p-[25mm] relative",
        "prose prose-slate max-w-none"
      )} style={{ 
        lineHeight: '1.6',
        fontFamily: fontFamily,
        fontSize: `${fontSize}px`,
        color: textColor
      }}>
        {/* Page Header */}
        <div className="flex justify-between text-[10px] text-slate-300 uppercase tracking-widest mb-12 border-b pb-2">
          <span>{title}</span>
          <span>Lumina Digital</span>
        </div>

        <div className="content-area prose-hr:border-dashed prose-hr:border-slate-300 prose-hr:my-10" dangerouslySetInnerHTML={{ __html: content }} />

        {/* Page Footer / Page Number */}
        <div className="mt-20 flex justify-center text-xs text-slate-400 font-medium italic">
          — 1 —
        </div>
      </div>

      <div className="text-slate-400 text-sm italic pb-12">
        Fin de la previsualización rápida
      </div>
    </div>
  )
}
