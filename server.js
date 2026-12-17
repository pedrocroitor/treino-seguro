// Servidor único: entrega o front (public/) e a API (/api/sessoes).
// Não usa nenhuma dependência além do próprio Node.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, "data", "sessoes.json");

const ARQUIVOS = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/style.css": ["style.css", "text/css; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
};

/* ---------- dados ---------- */
fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
const sessoes = fs.existsSync(DATA_FILE) ? JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) : {};

function salvar() {
  // Grava num temporário e renomeia, para nunca deixar o arquivo pela metade.
  fs.writeFileSync(DATA_FILE + ".tmp", JSON.stringify(sessoes, null, 2));
  fs.renameSync(DATA_FILE + ".tmp", DATA_FILE);
}

/* ---------- http ---------- */
function json(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function erro(status, mensagem) {
  return Object.assign(new Error(mensagem), { status });
}

async function lerJson(req) {
  if (!(req.headers["content-type"] || "").startsWith("application/json")) throw erro(415, "Envie JSON");
  const partes = [];
  let tamanho = 0;
  for await (const parte of req) {
    tamanho += parte.length;
    if (tamanho > 1024 * 1024) throw erro(413, "Conteúdo grande demais");
    partes.push(parte);
  }
  let corpo;
  try { corpo = JSON.parse(Buffer.concat(partes).toString("utf8")); } catch { throw erro(400, "JSON inválido"); }
  if (!corpo || typeof corpo !== "object" || Array.isArray(corpo)) throw erro(400, "JSON inválido");
  return corpo;
}

async function tratar(req, res) {
  const rota = req.url.split("?")[0];

  if (req.method === "GET" && ARQUIVOS[rota]) {
    const [nome, tipo] = ARQUIVOS[rota];
    res.writeHead(200, { "Content-Type": tipo, "Cache-Control": "no-cache" });
    return res.end(fs.readFileSync(path.join(__dirname, "public", nome)));
  }

  // Lista todos os treinos, do mais novo para o mais antigo
  if (req.method === "GET" && rota === "/api/sessoes") {
    return json(res, 200, Object.values(sessoes).sort((a, b) => b.inicio - a.inicio));
  }

  const sid = (rota.match(/^\/api\/sessoes\/(s[a-z0-9]{1,40})$/) || [])[1];

  // Cria ou atualiza um treino (as observações do mentor só mudam pelo PATCH)
  if (sid && req.method === "PUT") {
    const doc = await lerJson(req);
    if (!Number.isFinite(doc.inicio) || !Array.isArray(doc.respostas) || !Array.isArray(doc.eventos)) {
      throw erro(400, "Treino inválido");
    }
    sessoes[sid] = { ...doc, sid, notas: sessoes[sid] ? sessoes[sid].notas : "" };
    salvar();
    return json(res, 200, { ok: true });
  }

  // Salva as observações do mentor
  if (sid && req.method === "PATCH") {
    const { notas } = await lerJson(req);
    if (typeof notas !== "string") throw erro(400, "Observações inválidas");
    if (!sessoes[sid]) throw erro(404, "Treino não encontrado");
    sessoes[sid].notas = notas;
    salvar();
    return json(res, 200, { ok: true });
  }

  throw erro(404, "Não encontrado");
}

const server = http.createServer((req, res) => {
  tratar(req, res).catch((e) => {
    if (!e.status) console.error(e);
    json(res, e.status || 500, { erro: e.status ? e.message : "Erro interno" });
  });
});

server.on("error", (e) => {
  if (e.code !== "EADDRINUSE") throw e;
  console.error(`A porta ${PORT} já está em uso. Tente: PORT=3001 npm start`);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Treino Seguro:  http://localhost:${PORT}`);
  console.log(`Área do mentor: http://localhost:${PORT}/#mentor`);
});
