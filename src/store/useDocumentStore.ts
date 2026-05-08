import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface DocumentState {
  title: string
  content: string
  theme: 'minimal' | 'corporate' | 'modern' | 'classic'
  fontSize: number
  fontFamily: string
  textColor: string
  setTitle: (title: string) => void
  setContent: (content: string) => void
  setTheme: (theme: 'minimal' | 'corporate' | 'modern' | 'classic') => void
  setFontSize: (size: number) => void
  setFontFamily: (family: string) => void
  setTextColor: (color: string) => void
}

export const useDocumentStore = create<DocumentState>()(
  persist(
    (set) => ({
      title: 'Mi Nuevo Libro',
      content: '<h2>Introducción</h2><p>Comienza a escribir tu historia aquí...</p>',
      theme: 'classic',
      fontSize: 16,
      fontFamily: 'var(--font-lora), serif',
      textColor: '#1e293b',
      setTitle: (title) => set({ title }),
      setContent: (content) => set({ content }),
      setTheme: (theme) => set({ theme }),
      setFontSize: (fontSize) => set({ fontSize }),
      setFontFamily: (fontFamily) => set({ fontFamily }),
      setTextColor: (textColor) => set({ textColor }),
    }),
    {
      name: 'lumina-document-storage', // Nombre de la clave en localStorage
    }
  )
)
