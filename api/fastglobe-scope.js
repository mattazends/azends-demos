// Relay: Fastglobe Scope Reader page -> reader back end. Keeps the back end URL off the client.
const READER = 'https://fastglobe-scope-reader-e3165f33.base44.app/api/scope';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    const r = await fetch(READER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    const data = await r.json().catch(() => ({ error: 'reader_error', message: 'The reader could not process these files. Try again.' }));
    if (data && data.detail) delete data.detail;
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(500).json({ error: 'relay_error', message: 'Something went wrong reading the scope. Try again.' });
  }
}
