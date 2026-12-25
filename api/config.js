// Lê as variáveis de ambiente na Vercel (Settings → Environment Variables)
// e expõe SOMENTE o que é público para o site. Nunca coloque segredos aqui.
//
//   WHATSAPP  -> número com DDI + DDD, só dígitos. Ex: 5511987654321
//   INSTAGRAM -> @usuario, usuario ou link completo do perfil
//
// Depois de criar/alterar as variáveis, faça um Redeploy para valerem.

function onlyDigits(v) {
  return String(v || '').replace(/\D/g, '');
}

function normalizeInstagram(raw) {
  var v = String(raw || '').trim();
  if (!v) return { url: '', handle: '' };
  if (/^https?:\/\//i.test(v)) {
    var m = v.replace(/\/+$/, '').match(/instagram\.com\/([A-Za-z0-9._]+)/i);
    var handle = m ? m[1] : '';
    return { url: v, handle: handle ? '@' + handle : '' };
  }
  v = v.replace(/^@/, '').replace(/\//g, '');
  return { url: 'https://instagram.com/' + v, handle: '@' + v };
}

module.exports = function handler(req, res) {
  var wa = onlyDigits(process.env.WHATSAPP || process.env.NEXT_PUBLIC_WHATSAPP || '');
  var ig = normalizeInstagram(process.env.INSTAGRAM || process.env.NEXT_PUBLIC_INSTAGRAM || '');

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  res.statusCode = 200;
  res.end(JSON.stringify({
    whatsapp: wa,
    whatsappReady: wa.length >= 12,
    instagram: ig.url,
    instagramHandle: ig.handle,
    instagramReady: !!ig.url
  }));
};
