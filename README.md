# CV Pro — Generador de CV con IA 🚀

Aplicación web para generar CVs profesionales usando **Google Gemini API (gratis)** con descarga en PDF. Diseño moderno, 100% responsive.

## Características

- Formulario guiado en 5 pasos
- Generación de CV con IA optimizada para ATS
- Descarga directa en PDF (formato A4)
- Diseño profesional y responsive (móvil, tablet, desktop)
- Backend seguro con Vercel Serverless Functions
- **100% gratis** con Google Gemini API (1,500 requests/día sin tarjeta)

## Estructura del proyecto

```
cv-generator/
├── api/
│   └── generate-cv.js    # Serverless function (llama a Gemini de forma segura)
├── public/
│   └── index.html        # Frontend completo
├── .env.example          # Plantilla de variables de entorno
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

---

## Paso 0 — Obtener API Key de Gemini (GRATIS, sin tarjeta)

1. Entra a [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
2. Inicia sesión con tu cuenta de Google
3. Clic en **"Create API Key"**
4. Copiá la key (empieza con `AIzaSy...`)
5. Guardala, la vas a necesitar en el Paso 3

---

## Despliegue en Vercel (gratis)

### Paso 1 — Subir a GitHub

```bash
# En tu terminal, dentro de la carpeta del proyecto:
git init
git add .
git commit -m "feat: generador de CV con IA (Gemini)"

# Crear repositorio en github.com y luego:
git remote add origin https://github.com/TU_USUARIO/cv-generator.git
git branch -M main
git push -u origin main
```

### Paso 2 — Conectar con Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub
2. Clic en **"Add New Project"**
3. Selecciona el repositorio `cv-generator`
4. Clic en **"Deploy"**

### Paso 3 — Agregar la API Key (¡importante!)

1. En tu proyecto de Vercel, ve a **Settings → Environment Variables**
2. Agrega la siguiente variable:

| Nombre | Valor |
|--------|-------|
| `GEMINI_API_KEY` | `AIzaSy_tu-key-aquí` |

3. Selecciona los entornos: **Production**, **Preview** y **Development**
4. Clic en **Save**
5. Ve a **Deployments** → clic en los tres puntos → **Redeploy**

✅ ¡Listo! Tu app estará en `https://tu-proyecto.vercel.app`

---

## Desarrollo local

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar el archivo de entorno
cp .env.example .env.local

# 3. Editar .env.local y poner tu API key de Gemini
# GEMINI_API_KEY=AIzaSy_...

# 4. Iniciar servidor de desarrollo
npm run dev
# La app estará en http://localhost:3000
```

---

## Tecnologías

- **Frontend**: HTML, CSS, JavaScript vanilla
- **Backend**: Vercel Serverless Functions (Node.js)
- **IA**: Google Gemini 2.5 Flash API (gratis)
- **PDF**: html2pdf.js (client-side)
- **Deploy**: Vercel (gratis)

---

## Notas importantes

- La API key de Gemini **nunca** se expone en el frontend
- El archivo `.env.local` está en `.gitignore` — nunca se sube a GitHub
- Vercel guarda la key como variable de entorno segura en el servidor
- Límite gratuito de Gemini: **1,500 requests/día** (más que suficiente para una tarea)
