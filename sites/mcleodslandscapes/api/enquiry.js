// Website quote form -> private relay -> email to Sam.
// RELAY_URL and RELAY_KEY are Vercel environment variables (never in the browser).
export async function POST(request) {
  try {
    const fd = await request.formData();
    const get = (k) => (fd.get(k) || '').toString().trim().slice(0, 3000);
    if (get('_gotcha')) return Response.json({ ok: true });
    const body = {
      name: get('name'), phone: get('phone'), email: get('email'), postcode: get('postcode'),
      project: get('project'), size: get('size'), when: get('when'), note: get('note'), photos: []
    };
    if (process.env.RELAY_KEY && get('_qa') === process.env.RELAY_KEY) body.preview = true;
    if (!body.name || !body.phone) return Response.json({ ok: false, error: 'missing' }, { status: 400 });
    for (const p of fd.getAll('photos').slice(0, 4)) {
      if (p && typeof p.arrayBuffer === 'function' && p.size > 0 && p.size < 4.5e6) {
        body.photos.push({ content: Buffer.from(await p.arrayBuffer()).toString('base64') });
      }
    }
    let r, last = '';
    for (let i = 0; i < 2; i++) {
      r = await fetch(process.env.RELAY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-relay-key': process.env.RELAY_KEY },
        body: JSON.stringify(body)
      });
      if (r.ok) return Response.json({ ok: true });
      last = r.status + ' ' + (await r.text()).slice(0, 300);
    }
    console.error('relay failed', last);
    return Response.json({ ok: false }, { status: 502 });
  } catch (e) {
    console.error(e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
