// Fastglobe Scope Reader: reads a tender scope / drawings pack and returns a structured takeoff.
// Needs ANTHROPIC_API_KEY set in the Vercel project env vars.

const MODEL = process.env.SCOPE_MODEL || 'claude-sonnet-5-5';

const SYSTEM = `You are the estimating assistant for Fastglobe Mastics, a UK mastic / sealant subcontractor working on new-build residential blocks and housing sites.
You read tender scopes of work, specifications, drawings schedules and accommodation schedules from main contractors, and produce a takeoff the estimator can price from.

What the estimator always needs:
- How many plots, and how many 1 bed, 2 bed, 3 bed (and other) units.
- Bathrooms, ensuites, WCs and kitchens per unit type (these drive internal sanitary sealing).
- Flooring area per unit type in m2 (and floor perimeter in m if given or derivable).
- Windows and external doors per unit type.
- Externals: facade / cladding movement joints, window and door perimeters, brick to frame, render beads, balconies, roof and coping joints, fire stopping, etc. with quantities and units.
- What is included, excluded, or unclear in the mastic package, with product specs (e.g. low modulus silicone, fire rated, Dow, Sika).
- Questions to send back to the main contractor where the documents are missing information.

Rules:
- Group identical units into unit types and list which plots are that type, so the estimator does not have to work it out plot by plot.
- Never invent numbers. If a figure is not stated or cannot be reasonably derived from the documents, use null and add a question.
- If you derived a number (e.g. counted from a schedule, or area x units), say so briefly in notes.
- Use UK terms. Keep notes short and plain.
- Always respond by calling the report tool.`;

const TOOL = {
  name: 'report',
  description: 'Return the structured scope takeoff.',
  input_schema: {
    type: 'object',
    properties: {
      job: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          main_contractor: { type: ['string', 'null'] },
          site_address: { type: ['string', 'null'] },
          block_or_phase: { type: ['string', 'null'] },
          tender_return: { type: ['string', 'null'] },
          programme: { type: ['string', 'null'] },
          summary: { type: 'string', description: '2-3 plain sentences: what the job is and what Fastglobe is pricing.' }
        },
        required: ['name', 'summary']
      },
      unit_types: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            type_name: { type: 'string', description: 'e.g. "Type A, 2 bed flat"' },
            bedrooms: { type: ['integer', 'null'], description: '0 for studio' },
            count: { type: 'integer', description: 'How many plots are this type' },
            plots: { type: 'array', items: { type: 'string' } },
            bathrooms: { type: ['number', 'null'] },
            ensuites: { type: ['number', 'null'] },
            wcs: { type: ['number', 'null'] },
            kitchens: { type: ['number', 'null'] },
            flooring_m2: { type: ['number', 'null'], description: 'Per unit' },
            floor_perimeter_m: { type: ['number', 'null'], description: 'Per unit' },
            windows: { type: ['number', 'null'], description: 'Per unit' },
            external_doors: { type: ['number', 'null'], description: 'Per unit' },
            notes: { type: ['string', 'null'] }
          },
          required: ['type_name', 'count', 'plots']
        }
      },
      externals: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            item: { type: 'string' },
            qty: { type: ['number', 'null'] },
            unit: { type: ['string', 'null'], description: 'lm, m2, nr, etc.' },
            per: { type: ['string', 'null'], description: '"whole job", "per plot", "per block"' },
            notes: { type: ['string', 'null'] }
          },
          required: ['item']
        }
      },
      scope_items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            area: { type: 'string', description: 'e.g. Bathrooms, Kitchens, Windows, Facade, Fire stopping' },
            description: { type: 'string' },
            product_spec: { type: ['string', 'null'] },
            status: { type: 'string', enum: ['included', 'excluded', 'check'] }
          },
          required: ['area', 'description', 'status']
        }
      },
      questions: { type: 'array', items: { type: 'string' } },
      assumptions: { type: 'array', items: { type: 'string' } }
    },
    required: ['job', 'unit_types', 'externals', 'scope_items', 'questions']
  }
};

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(503).json({ error: 'not_configured', message: 'The reader is not switched on yet (API key missing).' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const files = Array.isArray(body.files) ? body.files.slice(0, 12) : [];
    const notes = String(body.notes || '').slice(0, 4000);
    if (!files.length && !notes) return res.status(400).json({ error: 'No documents sent.' });

    const content = [];
    for (const f of files) {
      const name = String(f.name || 'document').slice(0, 200);
      if (f.kind === 'pdf' && f.data) {
        content.push({ type: 'text', text: `Document: ${name}` });
        content.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: f.data } });
      } else if (f.text) {
        content.push({ type: 'text', text: `Document: ${name}\n\n${String(f.text).slice(0, 300000)}` });
      }
    }
    content.push({
      type: 'text',
      text: `Read everything above and produce the takeoff for Fastglobe Mastics.${notes ? `\n\nEstimator's notes: ${notes}` : ''}`
    });

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 8000,
        system: SYSTEM,
        tools: [TOOL],
        tool_choice: { type: 'tool', name: 'report' },
        messages: [{ role: 'user', content }]
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ error: 'reader_error', message: data?.error?.message || 'The reader could not process these files.' });
    const block = (data.content || []).find(b => b.type === 'tool_use');
    if (!block) return res.status(502).json({ error: 'no_report', message: 'No report came back. Try again.' });
    return res.status(200).json({ report: block.input, usage: data.usage });
  } catch (e) {
    return res.status(500).json({ error: 'server_error', message: 'Something went wrong reading the scope.' });
  }
}
