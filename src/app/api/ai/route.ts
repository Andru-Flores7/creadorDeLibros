import { NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { prompt, content, action, title, indexText, writeContent } = body
    const apiKey = process.env.OPENAI_API_KEY

    // 1. Generate full book content from a user-provided index
    if (action === 'generate-from-index') {
      if (!apiKey) {
        const lines = indexText.split('\n').filter((l: string) => l.trim() !== '')
        let mockHtml = `<h1>${title || 'Libro Generado'}</h1>`
        lines.forEach((line: string) => {
          mockHtml += `<h2>${line}</h2>`
          if (writeContent) {
            mockHtml += `<p>Contenido generado para: <strong>${line}</strong>. (Simulación)</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>`
          }
        })
        return NextResponse.json({ text: mockHtml, isMock: true })
      }

      const openai = new OpenAI({ apiKey })
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Eres un escritor fantasma de élite. Genera contenido profesional en HTML (h2, p) para el índice proporcionado." },
          { role: "user", content: `Libro: ${title}\nÍndice:\n${indexText}\nEscribir contenido: ${writeContent}` }
        ],
      })
      return NextResponse.json({ text: completion.choices[0].message.content })
    }

    // 2. Professional Book Transformation (Clean)
    if (action === 'clean') {
      if (!apiKey) {
        let cleaned = content
          .replace(/Capítulo (\d+):/gi, '<h2>Capítulo $1:</h2>')
          .replace(/Introducción/gi, '<h2>Introducción</h2>')
          .split('\n')
          .filter((line: string) => line.trim() !== '')
          .map((line: string) => line.startsWith('<h2>') ? line : `<p>${line}</p>`)
          .join('')
        return NextResponse.json({ text: `<h1>${title || 'Documento'}</h1>${cleaned}`, isMock: true })
      }

      const openai = new OpenAI({ apiKey })
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Transforma el texto en formato libro profesional (h2, p, boxes)." },
          { role: "user", content: `Título: ${title}\nContenido:\n${content}` }
        ],
      })
      return NextResponse.json({ text: completion.choices[0].message.content })
    }

    // 3. Standard AI generation
    if (!apiKey) {
      const topic = prompt || "contenido literario"
      return NextResponse.json({ 
        text: `Este es un borrador generado por Lumina sobre: "${topic}". \n\nEl camino hacia el éxito editorial comienza con una estructura sólida. Al integrar este contenido, asegúrate de mantener un tono coherente que resuene con tu audiencia. Lumina te ayuda a expandir estas ideas para convertirlas en un manuscrito completo.`, 
        isMock: true 
      })
    }

    const openai = new OpenAI({ apiKey })
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Eres Lumina, un asistente de escritura creativa." },
        { role: "user", content: prompt || `Mejora este contenido: ${content}` }
      ],
    })
    return NextResponse.json({ text: completion.choices[0].message.content })

  } catch (error: any) {
    console.error('AI Route Error:', error)
    return NextResponse.json({ error: 'Failed to process AI request' }, { status: 500 })
  }
}
