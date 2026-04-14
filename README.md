# CV Pro — Generador de CV con IA 🚀

Aplicación web para generar CVs profesionales usando la API de Claude (Anthropic) con descarga en PDF. Diseño moderno, 100% responsive.

## Características

- Formulario guiado en 5 pasos
- Generación de CV con IA optimizada para ATS
- Descarga directa en PDF (formato A4)
- Diseño profesional y responsive (móvil, tablet, desktop)
- Backend seguro con Vercel Serverless Functions

## Estructura del proyecto

```
cv-generator/
├── api/
│   └── generate-cv.js    # Serverless function (backend seguro)
├── public/
│   └── index.html        # Frontend completo
├── .env.example          # Plantilla de variables de entorno
├── .gitignore
├── package.json
├── vercel.json           # Configuración de Vercel
└── README.md
```

---

## Despliegue en Vercel (gratis)

### Paso 1 — Subir a GitHub

```bash
# En tu terminal, dentro de la carpeta del proyecto:
git init
git add .
git commit -m "feat: generador de CV con IA"

# Crear repositorio en github.com y luego:
git remote add origin https://github.com/TU_USUARIO/cv-generator.git
git branch -M main
git push -u origin main
```

### Paso 2 — Conectar con Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub
2. Clic en **"Add New Project"**
3. Selecciona el repositorio `cv-generator`
4. Clic en **"Deploy"** (Vercel detecta la configuración automáticamente)

### Paso 3 — Agregar la API Key (¡importante!)

1. En tu proyecto de Vercel, ve a **Settings → Environment Variables**
2. Agrega la siguiente variable:

| Nombre | Valor |
|--------|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-tu-api-key-aquí` |

3. Selecciona los entornos: **Production**, **Preview** y **Development**
4. Clic en **Save**
5. Ve a **Deployments** y haz **Redeploy** para aplicar la variable

> Obtén tu API key en: https://console.anthropic.com/

---

## Desarrollo local

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar el archivo de entorno
cp .env.example .env.local

# 3. Editar .env.local y poner tu API key real
# ANTHROPIC_API_KEY=sk-ant-...

# 4. Iniciar servidor de desarrollo
npm run dev
# La app estará en http://localhost:3000
```

---

## Tecnologías

- **Frontend**: HTML, CSS, JavaScript vanilla
- **Backend**: Vercel Serverless Functions (Node.js)
- **IA**: Anthropic Claude API
- **PDF**: html2pdf.js (client-side)
- **Deploy**: Vercel (gratis)

---

## Notas importantes

- La API key de Anthropic **nunca** se expone en el frontend
- El archivo `.env.local` está en `.gitignore` — nunca se sube a GitHub
- Vercel guarda la key como variable de entorno segura en el servidor
