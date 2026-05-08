import { useState } from 'react'
import { useDocumentStore } from '@/store/useDocumentStore'

export function useAI() {
  const [isLoading, setIsLoading] = useState(false)
  const { content, setContent } = useDocumentStore()

  const generateContent = async (prompt: string, action: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, content, action }),
      })
      const data = await response.json()
      
      if (data.text) {
        setContent(content + `<p>${data.text}</p>`)
      }
    } catch (error) {
      console.error('AI Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const smartCleanContent = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action: 'clean', 
          content, 
          title: useDocumentStore.getState().title 
        }),
      })
      const data = await response.json()
      
      if (data.text) {
        setContent(data.text) // Replace with cleaned/structured content
      }
    } catch (error) {
      console.error('AI Clean Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const generateFromIndex = async (indexText: string, writeContent: boolean) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action: 'generate-from-index', 
          indexText, 
          writeContent,
          title: useDocumentStore.getState().title 
        }),
      })
      const data = await response.json()
      
      if (data.text) {
        setContent(data.text) // Replace entire content with the new structure
      }
    } catch (error) {
      console.error('AI Index Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return { generateContent, smartCleanContent, generateFromIndex, isLoading }
}
