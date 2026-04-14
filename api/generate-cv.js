export default async function handler(req, res) {
  // Solo permitir POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key no configurada en el servidor' });
  }

  const { datos } = req.body;
  if (!datos) {
    return res.status(400).json({ error: 'Datos del candidato requeridos' });
  }

  const prompt = `Eres un experto en recursos humanos y redacción de CVs profesionales. Crea un CV moderno, profesional y optimizado para ATS (Applicant Tracking Systems) basado en los siguientes datos del candidato.

DATOS DEL CANDIDATO:
${JSON.stringify(datos, null, 2)}

INSTRUCCIONES:
1. Genera un CV completo en formato HTML usando EXACTAMENTE las clases CSS que te indico (ya están definidas en la página)
2. Usa el siguiente esquema HTML exacto:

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
    <p>[RESUMEN POTENTE DE 3-4 LÍNEAS con keywords ATS del sector. Menciona años de experiencia, especialidades clave y propuesta de valor única. Usa tercera persona.]</p>
  </div>

  [SI HAY EXPERIENCIAS:]
  <div class="cv-section">
    <h2>Experiencia profesional</h2>
    [Para CADA experiencia, repetir este bloque:]
    <div class="cv-exp">
      <div class="cv-exp-header">
        <span class="cv-exp-title">[CARGO]</span>
        <span class="cv-exp-date">[MES/AÑO INICIO] – [MES/AÑO FIN o Actualidad]</span>
      </div>
      <div class="cv-exp-company">[EMPRESA] · [MODALIDAD]</div>
      <ul>
        <li>[Logro con verbo de acción + métrica o impacto]</li>
        <li>[Logro 2]</li>
        <li>[Logro 3 si aplica]</li>
      </ul>
    </div>
  </div>

  [SI HAY EDUCACIÓN:]
  <div class="cv-section">
    <h2>Educación</h2>
    [Para CADA educación:]
    <div class="cv-exp">
      <div class="cv-exp-header">
        <span class="cv-exp-title">[TÍTULO OBTENIDO]</span>
        <span class="cv-exp-date">[AÑO INICIO] – [AÑO FIN]</span>
      </div>
      <div class="cv-exp-company">[INSTITUCIÓN]</div>
    </div>
  </div>

  [SI HAY SKILLS TÉCNICAS:]
  <div class="cv-section">
    <h2>Habilidades técnicas</h2>
    <div class="cv-skills">
      [Para CADA skill: <span class="cv-skill">[SKILL]</span>]
    </div>
  </div>

  [SI HAY SKILLS BLANDAS:]
  <div class="cv-section">
    <h2>Habilidades blandas</h2>
    <div class="cv-skills">
      [chips con class="cv-skill"]
    </div>
  </div>

  [SI HAY IDIOMAS:]
  <div class="cv-section">
    <h2>Idiomas</h2>
    <div class="cv-skills">
      [chips con class="cv-skill" para cada idioma]
    </div>
  </div>

  [SI HAY CERTIFICACIONES:]
  <div class="cv-section">
    <h2>Certificaciones</h2>
    <ul>
      [lista de certificaciones con <li>]
    </ul>
  </div>
</div>

REGLAS CRÍTICAS:
- Responde ÚNICAMENTE con el HTML, sin markdown, sin bloques de código, sin texto antes o después
- Verbos de acción: lideré, desarrollé, implementé, optimicé, reduje costos en, aumenté, diseñé, coordiné, gestioné, automaticé
- Enriquecer logros con métricas estimadas si no hay datos (ej: "reduciendo tiempos en un ~20%")
- Si no hay perfil escrito, créalo basándote en la experiencia y sector: ${datos.sector || 'general'}
- Nivel del candidato: ${datos.nivel}
- Secciones vacías NO se incluyen`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 3000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'Error al llamar a la API de IA',
      });
    }

    const cvHtml = data.content
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('');

    return res.status(200).json({ cvHtml });
  } catch (error) {
    console.error('Error generando CV:', error);
    return res.status(500).json({ error: 'Error interno del servidor: ' + error.message });
  }
}
