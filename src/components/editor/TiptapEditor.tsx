"use client"

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import CharacterCount from '@tiptap/extension-character-count'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import TextAlign from '@tiptap/extension-text-align'
import { useEffect } from 'react'
import { useDocumentStore } from '@/store/useDocumentStore'
import { cn } from '@/lib/utils'
import { 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  Bold, 
  Italic, 
  Heading1, 
  Heading2, 
  List, 
  ListOrdered,
  FilePlus
} from 'lucide-react'

export default function TiptapEditor() {
  const { content, setContent, theme, fontSize, fontFamily, textColor } = useDocumentStore()

  const themeClasses: Record<string, string> = {
    minimal: "font-inter prose-slate",
    corporate: "font-serif prose-stone",
    modern: "font-outfit prose-indigo",
    classic: "font-serif prose-neutral",
  }

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder: 'Escribe algo increíble o usa la IA para empezar...',
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      CharacterCount,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: content,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[70vh] pb-40',
        style: `font-size: ${fontSize}px; font-family: ${fontFamily}; color: ${textColor}; line-height: 1.6;`
      },
    },
  })

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content)
    }
  }, [content, editor])

  if (!editor) return null

  return (
    <div className={cn(
      "w-full max-w-4xl mx-auto bg-white shadow-2xl min-h-[90vh] rounded-t-2xl border border-b-0 transition-all duration-500 overflow-hidden flex flex-col",
      themeClasses[theme] || themeClasses.minimal
    )}>
      {/* Editor Toolbar */}
      <div className="flex items-center gap-1 p-2 border-b bg-slate-50/50 backdrop-blur-md sticky top-0 z-10 flex-wrap">
        <ToolbarButton 
          active={editor.isActive('bold')} 
          onClick={() => editor.chain().focus().toggleBold().run()}
          icon={Bold}
        />
        <ToolbarButton 
          active={editor.isActive('italic')} 
          onClick={() => editor.chain().focus().toggleItalic().run()}
          icon={Italic}
        />
        <div className="w-[1px] h-4 bg-slate-200 mx-1" />
        <ToolbarButton 
          active={editor.isActive('heading', { level: 1 })} 
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          icon={Heading1}
        />
        <ToolbarButton 
          active={editor.isActive('heading', { level: 2 })} 
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          icon={Heading2}
        />
        <div className="w-[1px] h-4 bg-slate-200 mx-1" />
        <ToolbarButton 
          active={false} 
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          icon={FilePlus}
          label="Salto"
        />
        <div className="w-[1px] h-4 bg-slate-200 mx-1" />
        <ToolbarButton 
          active={editor.isActive({ textAlign: 'left' })} 
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          icon={AlignLeft}
        />
        <ToolbarButton 
          active={editor.isActive({ textAlign: 'center' })} 
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          icon={AlignCenter}
        />
        <ToolbarButton 
          active={editor.isActive({ textAlign: 'right' })} 
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          icon={AlignRight}
        />
      </div>

      <div className="py-16 px-12 flex-1 overflow-y-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

function ToolbarButton({ active, onClick, icon: Icon }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-2 rounded-lg transition-all hover:bg-slate-200",
        active ? "bg-primary/10 text-primary shadow-sm" : "text-slate-600"
      )}
    >
      <Icon className="w-4 h-4" />
    </button>
  )
}
