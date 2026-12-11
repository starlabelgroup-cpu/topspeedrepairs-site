/* P-118: /favicon.ico served from here (vercel.json rewrite) because the
   GitHub write path is text-only and would corrupt a binary .ico in-repo.
   Bytes: real ICO (PNG entries 16/32/48) generated from favicon.svg's
   gauge mark, embedded base64 — same pattern as api/img.js. */
const B64 =
  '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';
module.exports = function (req, res) {
  const buf = Buffer.from(B64, 'base64');
  res.statusCode = 200;
  res.setHeader('Content-Type', 'image/x-icon');
  res.setHeader('Content-Length', buf.length);
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.end(buf);
};
