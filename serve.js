// Cold Files: tiny static web server for the game (no installs needed).
// Supports Range requests so audio and video can seek.
//   node serve.js [port] [folder]
const http = require("http"), fs = require("fs"), path = require("path");
const PORT = +(process.argv[2] || 4010);
const ROOT = path.resolve(process.argv[3] || path.join(__dirname, "app"));
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".json": "application/json",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon",
  ".mp4": "video/mp4", ".mp3": "audio/mpeg", ".wav": "audio/wav", ".webm": "video/webm" };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(ROOT, path.normalize(p).replace(/^(\.\.[\/\\])+/, ""));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
    const head = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": /\.(html|js)$/.test(file) ? "no-cache" : "public, max-age=86400" };
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
    if (m) {
      let start = m[1] ? +m[1] : st.size - +m[2], end = m[1] && m[2] ? +m[2] : st.size - 1;
      if (isNaN(start) || start < 0 || start >= st.size || end >= st.size || start > end) { res.writeHead(416, { "Content-Range": "bytes */" + st.size }); return res.end(); }
      res.writeHead(206, Object.assign(head, { "Content-Range": `bytes ${start}-${end}/${st.size}`, "Content-Length": end - start + 1 }));
      if (req.method === "HEAD") return res.end();
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    if (/\.html$/i.test(file)) {
      // The page is written for Claude, which adds the document header itself. Add it here so phones size it correctly.
      let html = fs.readFileSync(file, "utf8");
      if (!/<!doctype/i.test(html.slice(0, 200))) html = '<!doctype html>\n<html lang="en">\n<head>\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#10151c">\n' + html.replace(/<style>/i, "</head>\n<body>\n<style>") + "\n</body>\n</html>\n";
      const buf = Buffer.from(html, "utf8");
      res.writeHead(200, Object.assign(head, { "Content-Length": buf.length }));
      return res.end(req.method === "HEAD" ? undefined : buf);
    }
    res.writeHead(200, Object.assign(head, { "Content-Length": st.size }));
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, "127.0.0.1", () => console.log(`Cold Files on http://localhost:${PORT} from ${ROOT}`));
