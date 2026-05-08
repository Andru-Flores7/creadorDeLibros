# Lumina Author - Ebook SaaS Profesional

Bienvenido a **Lumina Author**, la plataforma definitiva para la creación de ebooks y documentos digitales de alta gama.

## ✨ Funcionalidades Principales

- **Editor Inteligente (TipTap)**: Escritura fluida con soporte para tablas, listas y jerarquías.
- **Asistente de IA**: Reescribe, expande y optimiza tu contenido con un clic.
- **Temas Dinámicos**: Cambia el estilo visual de todo tu documento instantáneamente (Minimalista, Corporativo, Moderno).
- **Dashboard de Gestión**: Organiza tus proyectos y empieza rápido con plantillas predefinidas.
- **Exportación Profesional**: Descarga en PDF, EPUB, DOCX y formato optimizado para Amazon KDP.
- **Diseño Premium**: Interfaz moderna con animaciones suaves, glassmorphism y tipografía cuidada.

## 🚀 Tecnologías Utilizadas

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript.
- **Estilos**: Tailwind CSS v4, Framer Motion, Lucide React.
- **Estado**: Zustand.
- **Editor**: TipTap Headless.

## 🛠️ Instalación y Uso

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Configurar variables de entorno (Opcional para IA real):
   Crea un archivo `.env.local` y agrega:
   ```env
   OPENAI_API_KEY=tu_clave_aqui
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

- `src/app`: Rutas y páginas (Landing, Dashboard, Editor, API).
- `src/components`: UI atómica y componentes complejos (Editor, Modales).
- `src/store`: Gestión de estado global con Zustand.
- `src/hooks`: Lógica de negocio reutilizable (IA).
- `src/lib`: Utilidades y definiciones de temas.

---
Desarrollado como un equipo completo para entregar una experiencia SaaS real y escalable.
