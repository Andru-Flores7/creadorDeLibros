export type ExportFormat = 'pdf-digital' | 'pdf-physical' | 'epub' | 'docx'

interface ExportOptions {
  title: string
  content: string
  theme: string
  fontSize: number
  fontFamily: string
  textColor: string
}

export async function exportDocument(format: ExportFormat, options: ExportOptions) {
  const { title, content, theme, fontSize, fontFamily, textColor } = options
  
  // Importación dinámica para evitar errores de SSR (Server Side Rendering)
  const html2pdf = (await import('html2pdf.js')).default

  if (format === 'pdf-digital' || format === 'pdf-physical') {
    return exportToPDF(html2pdf, format, title, content, theme, fontSize, fontFamily, textColor)
  }
  alert(`La exportación a ${format} estará disponible próximamente.`)
}

async function exportToPDF(html2pdf: any, type: 'pdf-digital' | 'pdf-physical', title: string, content: string, theme: string, fontSize: number, fontFamily: string, textColor: string) {
  const widthPx = type === 'pdf-physical' ? 576 : 794 
  const paddingPx = type === 'pdf-physical' ? 94 : 75

  const container = document.createElement('div')
  container.style.position = 'fixed'
  container.style.top = '0'
  container.style.left = '0'
  container.style.width = '100%'
  container.style.height = '100%'
  container.style.zIndex = '-1'
  container.style.visibility = 'hidden'
  container.style.overflow = 'hidden'
  
  const element = document.createElement('div')
  element.className = `export-container ${theme}`
  element.style.width = `${widthPx}px`
  element.style.background = 'white'
  element.style.color = textColor
  element.style.fontFamily = fontFamily
  element.style.lineHeight = '1.6'
  element.style.padding = `${paddingPx}px`
  element.style.boxSizing = 'border-box'

  element.innerHTML = `
    <style>
      h1 { text-align: center; font-size: 32pt; margin-bottom: 80px; margin-top: 100px; font-weight: bold; }
      h2 { text-align: center; font-size: 20pt; margin-top: 60px; margin-bottom: 30px; font-weight: bold; page-break-before: always; }
      p { margin-bottom: 1.2em; text-align: justify; font-size: ${fontSize}px; orphans: 3; widows: 3; }
      p, li { page-break-inside: avoid !important; }
    </style>
    <h1>${title}</h1>
    <div class="content">${content}</div>
  `

  container.appendChild(element)
  document.body.appendChild(container)

  const opt = {
    margin: 0,
    filename: `${title.replace(/\s+/g, '_')}.pdf`,
    image: { type: 'jpeg', quality: 1.0 },
    html2canvas: { 
      scale: 2, 
      useCORS: true, 
      width: widthPx,
      windowWidth: widthPx
    },
    jsPDF: { 
      unit: 'mm', 
      format: type === 'pdf-digital' ? 'a4' : [152.4, 228.6],
      orientation: 'portrait' 
    }
  }

  try {
    const worker = html2pdf().set(opt).from(element)
    
    await worker.toPdf().get('pdf').then((pdf: any) => {
      const totalPages = pdf.internal.getNumberOfPages()
      const pageWidth = pdf.internal.pageSize.getWidth()
      const pageHeight = pdf.internal.pageSize.getHeight()
      
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i)
        pdf.setFontSize(9)
        pdf.setTextColor(150, 150, 150)
        pdf.text(`— ${i} —`, pageWidth / 2, pageHeight - 10, { align: 'center' })
      }
    }).save()
    
  } catch (error) {
    console.error('Export Error:', error)
  } finally {
    document.body.removeChild(container)
  }
}
