export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key de Gemini no configurada en el servidor.' });
  }

  const { datos } = req.body;
  if (!datos) {
    return res.status(400).json({ error: 'Datos del candidato requeridos.' });
  }

  const prompt = `Eres un experto en recursos humanos y redacción de CVs profesionales. Crea un CV moderno, profesional y optimizado para ATS (Applicant Tracking Systems) basado en los siguientes datos del candidato.

DATOS DEL CANDIDATO:
${JSON.stringify(datos, null, 2)}

INSTRUCCIONES:
Genera un CV completo en formato HTML usando EXACTAMENTE estas clases CSS (ya están definidas en la página):

<div class="cv-header">
  <h1>[NOMBRE COMPLETO]</h1>
  <p>[CARGO PROFESIONAL OPTIMIZADO CON KEYWORDS]</p>
  <div class="cv-contacts">
    <span>✉ [EMAIL]</span>
    [SI HAY TEL:] <span>📞 [TEL]</span>
    [SI HAY CIUDAD:] <span>📍 [CIUDAD]</span>
    [SI HAY LINKEDIN:] <span>🔗 [LINKEDIN]</span>
  </div>
</div>
<div class="cv-body">
  <div class="cv-section">
    <h2>Perfil profesional</h2>
    <p>[RESUMEN POTENTE DE 3-4 LÍNEAS con keywords ATS. Tercera persona.]</p>
  </div>
  [SI HAY EXPERIENCIAS:]
  <div class="cv-section">
    <h2>Experiencia profesional</h2>
    <div class="cv-exp">
      <div class="cv-exp-header">
        <span class="cv-exp-title">[CARGO]</span>
        <span class="cv-exp-date">[INICIO – FIN]</span>
      </div>
      <div class="cv-exp-company">[EMPRESA] · [MODALIDAD]</div>
      <ul><li>[Logro con verbo de acción + métrica]</li></ul>
    </div>
  </div>
  [SI HAY EDUCACIÓN:]
  <div class="cv-section">
    <h2>Educación</h2>
    <div class="cv-exp">
      <div class="cv-exp-header">
        <span class="cv-exp-title">[TÍTULO]</span>
        <span class="cv-exp-date">[AÑO INICIO – AÑO FIN]</span>
      </div>
      <div class="cv-exp-company">[INSTITUCIÓN]</div>
    </div>
  </div>
  [SI HAY SKILLS TÉCNICAS:]
  <div class="cv-section">
    <h2>Habilidades técnicas</h2>
    <div class="cv-skills"><span class="cv-skill">[SKILL]</span></div>
  </div>
  [SI HAY SKILLS BLANDAS:]
  <div class="cv-section">
    <h2>Habilidades blandas</h2>
    <div class="cv-skills"><span class="cv-skill">[SKILL]</span></div>
  </div>
  [SI HAY IDIOMAS:]
  <div class="cv-section">
    <h2>Idiomas</h2>
    <div class="cv-skills"><span class="cv-skill">[IDIOMA]</span></div>
  </div>
  [SI HAY CERTIFICACIONES:]
  <div class="cv-section">
    <h2>Certificaciones</h2>
    <ul><li>[CERT]</li></ul>
  </div>
</div>

REGLAS:
- Responde ÚNICAMENTE con el HTML, sin markdown, sin bloques de código, sin texto adicional
- Verbos de acción: lideré, desarrollé, implementé, optimicé, aumenté, diseñé, gestioné, automaticé
- Agrega métricas estimadas cuando no hay datos (ej: "mejorando la eficiencia en ~20%")
- Sector objetivo: ${datos.sector || 'general'} | Nivel: ${datos.nivel}
- No incluyas secciones vacías`;

  try {
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 3000,
        }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'Error al llamar a Gemini API'
      });
    }

    let cvHtml = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    if (!cvHtml) {
      return res.status(500).json({ error: 'Gemini no devolvió contenido. Intentá de nuevo.' });
    }

    // Limpiar posibles bloques de código markdown que Gemini a veces agrega
    cvHtml = cvHtml
      .replace(/^```html\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    return res.status(200).json({ cvHtml });

  } catch (error) {
    console.error('Error generando CV con Gemini:', error);
    return res.status(500).json({ error: 'Error interno del servidor: ' + error.message });
  }
}
