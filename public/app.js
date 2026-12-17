(function () {
  "use strict";

  var CENARIOS = [
    {
      titulo: "Filho com número novo", canal: "chat", canalLabel: "Mensagem no WhatsApp",
      intro: "Você recebe uma mensagem de um número que não está salvo no seu celular.",
      contato: "Número não salvo", numero: "+55 11 98xxx-4417", iniciais: "?", hora: "10:42",
      falas: [
        "Oi, sou eu, seu filho! Troquei de número, pode salvar esse aqui.",
        "Estou com problema no aplicativo do banco e preciso pagar uma conta hoje.",
        "Consegue fazer um Pix de R$ 1.850 pra mim? Amanhã eu devolvo. É urgente!"
      ],
      pergunta: "Seu filho nunca avisou que ia trocar de número. O que você faz?",
      options: [
        "Faço o Pix logo, porque ele parece estar com pressa e precisa de ajuda.",
        "Peço para ele mandar uma foto ou um áudio para provar que é ele.",
        "Não faço nada por esse número. Ligo para o número antigo do meu filho e confirmo com ele."
      ],
      correct: 2,
      dica: "Fotos e até vozes podem ser copiadas. Qual contato você já sabe que é verdadeiro?",
      explicacao: "O golpe do “número novo” usa a pressa e o carinho da família. Fotos e áudios podem ser copiados das redes sociais. O jeito seguro é falar com a pessoa por um número que você já conhecia.",
      sinais: ["Número desconhecido dizendo ser da família", "Pedido de dinheiro com urgência", "Promessa de devolver logo"],
      regra: "Pedido de dinheiro por mensagem? Confirme ligando para o número que você já conhecia."
    },
    {
      titulo: "Compra que você não fez", canal: "sms", canalLabel: "Mensagem de texto (SMS)",
      intro: "Chega um SMS avisando de uma compra alta no seu cartão.",
      contato: "29842", hora: "14:05",
      falas: ["BANCO: Compra APROVADA de R$ 4.890,00 em LOJA ELETRO. Se não reconhece, ligue AGORA para 0800 000 4321 e cancele."],
      pergunta: "Você não fez essa compra e ficou preocupado. Qual é a melhor atitude?",
      options: [
        "Ligo para o número da mensagem para cancelar a compra rapidamente.",
        "Não uso o número da mensagem. Ligo para o banco pelo número do verso do meu cartão ou pelo aplicativo oficial.",
        "Respondo a mensagem com meu CPF para o banco me identificar."
      ],
      correct: 1,
      dica: "Quem escreveu essa mensagem também escolheu o número de telefone que está nela.",
      explicacao: "A mensagem falsa cria um susto para você ligar para a central dos golpistas. Lá, alguém finge ser do banco e pede senhas ou transferências. Use sempre um contato oficial que você mesmo encontrou.",
      sinais: ["Susto com um valor alto", "Palavras como AGORA e URGENTE", "Número de telefone dentro da própria mensagem"],
      regra: "Para falar com o banco, use só o número do cartão ou do aplicativo oficial."
    },
    {
      titulo: "Falsa central do banco", canal: "ligacao", canalLabel: "Ligação telefônica",
      intro: "Seu telefone toca. A pessoa sabe seu nome completo e fala com muita educação.",
      contato: "Central de Segurança", numero: "0800 000 4321", hora: "02:17",
      falas: [
        "Bom dia, aqui é da central de segurança do seu banco.",
        "Identificamos uma invasão na sua conta. Vou enviar um código por SMS para confirmar que é você.",
        "Me diga o código e depois transfira seu saldo para uma conta segura que eu vou passar."
      ],
      pergunta: "A pessoa insiste que é urgente. O que você faz?",
      options: [
        "Desligo. Espero alguns minutos e ligo eu mesmo para o banco, pelo número oficial.",
        "Informo o código, porque ele chegou por mensagem do próprio banco.",
        "Transfiro o dinheiro para a conta segura que a pessoa indicou."
      ],
      correct: 0,
      dica: "Um banco de verdade pediria para você tirar o dinheiro da sua própria conta?",
      explicacao: "Bancos nunca pedem códigos, senhas ou transferência para “conta segura”. O código serve para o golpista entrar na sua conta. Esperar alguns minutos antes de ligar evita que o golpista continue na linha.",
      sinais: ["Pedido de código ou senha", "Conversa sobre “conta segura”", "Pressão para resolver durante a ligação"],
      regra: "Banco nunca pede senha, código nem transferência para proteger sua conta."
    },
    {
      titulo: "Funcionário na sua porta", canal: "pessoa", canalLabel: "Visita em casa",
      intro: "Mais cedo, alguém ligou dizendo que seu cartão foi clonado e que um funcionário iria buscá-lo.",
      contato: "A campainha toca",
      falas: [
        "Um motoboy de uniforme e crachá está no portão.",
        "Ele diz: “Vim buscar o cartão para o banco. Coloque num envelope junto com a senha anotada, por favor.”"
      ],
      pergunta: "O motoboy parece um funcionário de verdade. O que você faz?",
      options: [
        "Entrego o cartão cortado ao meio, porque assim ninguém consegue usar.",
        "Entrego o cartão e a senha, já que o banco avisou por telefone.",
        "Não entrego nada. Ligo para o banco pelo número do cartão e, se precisar, chamo a polícia no 190."
      ],
      correct: 2,
      dica: "Algum banco manda buscar cartão na casa do cliente?",
      explicacao: "Bancos nunca buscam cartões em casa. Mesmo cortado, o chip do cartão ainda pode ser usado. O crachá e o uniforme fazem parte da encenação.",
      sinais: ["Ligação avisando que alguém vai passar", "Pedido para entregar cartão ou senha", "Crachá e uniforme para parecer oficial"],
      regra: "Cartão e senha não saem da sua mão para ninguém."
    },
    {
      titulo: "Aviso de benefício bloqueado", canal: "email", canalLabel: "E-mail",
      intro: "Chega um e-mail dizendo que sua aposentadoria pode ser bloqueada.",
      contato: "INSS - Atualização Cadastral", numero: "atendimento@inss-beneficios-online.com",
      assunto: "Seu benefício será BLOQUEADO em 24 horas",
      falas: [
        "Prezado(a) segurado(a), identificamos pendências no seu cadastro.",
        "Para não perder o pagamento deste mês, atualize seus dados e sua senha bancária no botão abaixo."
      ],
      linkTexto: "Atualizar meus dados", linkUrl: "inss-beneficios-online.com/atualizar",
      pergunta: "Você ficou com medo de perder o pagamento. O que você faz?",
      options: [
        "Clico no botão e preencho rápido, para o benefício não ser bloqueado.",
        "Não clico. Confiro no aplicativo oficial Meu INSS ou ligo para o 135.",
        "Encaminho o e-mail para meus amigos, para eles também atualizarem."
      ],
      correct: 1,
      dica: "Olhe com atenção o endereço de quem enviou. Sites do governo terminam em gov.br.",
      explicacao: "O INSS não pede senha bancária por e-mail nem ameaça bloquear o benefício em poucas horas. O endereço de quem enviou não é do governo (gov.br). Confira sempre pelos canais oficiais.",
      sinais: ["Ameaça de bloqueio com prazo curto", "Pedido de senha bancária", "Endereço que não termina em gov.br"],
      regra: "Assuntos do governo: só pelo aplicativo oficial, por sites gov.br ou pelo telefone 135."
    },
    {
      titulo: "Pix para uma compra", canal: "pix", canalLabel: "Aplicativo do banco",
      intro: "Você achou uma TV de R$ 5.000 por R$ 1.999 num site. A loja só aceita Pix e diz que a oferta acaba em 10 minutos.",
      contato: "Banco Exemplo", valor: "R$ 1.999,00",
      campos: [
        ["Para", "Marcos A. Silva"],
        ["Instituição", "Banco Digital XYZ"],
        ["Chave Pix", "Celular (11) 9****-1234"],
        ["Descrição", "Pedido 88231"]
      ],
      falas: ["Tela de confirmação de Pix de R$ 1.999,00 para Marcos A. Silva."],
      pergunta: "Antes de confirmar, você vê que o Pix vai para uma pessoa, e não para a loja. O que você faz?",
      options: [
        "Cancelo o Pix. Pesquiso a loja e converso com alguém de confiança antes de comprar.",
        "Confirmo, porque a oferta vai acabar em 10 minutos.",
        "Confirmo e guardo o comprovante, porque assim recebo o dinheiro de volta se der errado."
      ],
      correct: 0,
      dica: "Confira o nome de quem vai receber. É o mesmo nome da loja?",
      explicacao: "Preço muito abaixo do normal, pagamento só por Pix e pressa são sinais de loja falsa. Antes de confirmar qualquer Pix, leia o nome de quem vai receber: se não bater, cancele. Depois de enviado, o dinheiro é difícil de recuperar.",
      sinais: ["Preço bom demais para ser verdade", "Só aceita Pix e tem contagem regressiva", "Nome de quem recebe diferente da loja"],
      regra: "Antes de confirmar um Pix, leia o nome de quem recebe. Na dúvida, não pague."
    }
  ];

  var L = ["A", "B", "C"];
  var LS_KEY = "treino-seguro:sessoes";
  var LS_BIG = "treino-seguro:letra-grande";
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var canSpeak = typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined";

  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12"></path><path d="M18 6L6 18"></path></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6v8"></path><path d="M12 18h.01"></path></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M18.5 5.5a9 9 0 0 1 0 13"></path></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"></path><path d="M10 21h4"></path><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"></path></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"></path></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5z"></path></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7"></path><path d="M5 10v10h14V10"></path><path d="M10 20v-6h4v6"></path></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"></rect><path d="M11 18h2"></path></svg>',
    saved: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>'
  };
  var CANAL_ICON = { chat: ICON.chat, sms: ICON.chat, ligacao: ICON.phone, email: ICON.mail, pessoa: ICON.home, pix: ICON.bank };
  var SAVE_TEXT = {
    idle: "",
    saving: "Salvando…",
    ok: "Respostas salvas",
    local: "Respostas salvas neste aparelho",
    err: "Sem conexão agora: as respostas continuam guardadas nesta tela"
  };

  var S = {
    view: "inicio", prevView: "inicio", name: "",
    idx: 0, sel: null, changes: 0, hint: false, answered: false, listened: false, shownAt: 0,
    session: null, mentorSel: null, saveState: "idle"
  };
  var sessions = {};
  var online = false, lastList = "", saveTimer = null, mentorDirty = false;
  var notesDraft = {};
  var app = document.getElementById("app");

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function fmtHora(t) { var d = new Date(t); return p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":" + p2(d.getSeconds()); }
  function fmtData(t) {
    if (!t) return "—";
    var d = new Date(t);
    return p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear() + " às " + p2(d.getHours()) + ":" + p2(d.getMinutes());
  }
  function fmtDataArquivo(t) { var d = new Date(t || Date.now()); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function segura(a) { return !!a.acertou; }

  /* ---------- armazenamento ---------- */
  function readLocal() {
    try { var r = localStorage.getItem(LS_KEY); return r ? (JSON.parse(r) || {}) : {}; } catch (e) { return {}; }
  }
  function writeLocal() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(sessions)); } catch (e) {}
  }
  sessions = readLocal();

  function setSave(state) {
    S.saveState = state;
    var el = document.getElementById("save-state");
    if (!el) return;
    el.setAttribute("data-state", state);
    el.querySelector(".save-icon").innerHTML = (state === "ok" || state === "local") ? ICON.saved : "";
    el.querySelector(".save-text").textContent = SAVE_TEXT[state] || "";
  }

  function scheduleSave() {
    if (!S.session) return;
    S.session.atualizado = Date.now();
    sessions[S.session.sid] = clone(S.session);
    setSave("saving");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { persistCurrent(0); }, 350);
  }

  function api(method, path, body) {
    return fetch("/api/sessoes" + path, {
      method: method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  function persistCurrent(attempt) {
    if (!S.session) return;
    var doc = clone(S.session);
    writeLocal();
    api("PUT", "/" + doc.sid, doc).then(function () {
      setSave("ok");
    }).catch(function () {
      if (!attempt) setTimeout(function () { persistCurrent(1); }, 1000);
      else setSave("err");
    });
  }

  function logEv(tipo, detalhe) {
    if (!S.session) return;
    S.session.eventos.push({ t: Date.now(), tipo: tipo, detalhe: detalhe || "" });
    if (S.session.eventos.length > 400) S.session.eventos = S.session.eventos.slice(-400);
    scheduleSave();
  }

  function allSessions() {
    var m = {};
    Object.keys(sessions).forEach(function (k) { m[k] = sessions[k]; });
    if (S.session) m[S.session.sid] = S.session;
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return (b.inicio || 0) - (a.inicio || 0); });
  }

  // Busca os treinos no servidor; a área do mentor se atualiza sozinha.
  function syncSessions() {
    return api("GET", "").then(function (list) {
      var text = JSON.stringify(list);
      if (online && text === lastList) return;
      online = true;
      lastList = text;
      sessions = {};
      list.forEach(function (d) { sessions[d.sid] = d; });
      refreshMentor();
    }).catch(function () {
      if (online) { online = false; refreshMentor(); }
    });
  }

  /* ---------- CSV ---------- */
  function csvCell(v) {
    var s = String(v == null ? "" : v);
    return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function csvRow(arr) { return arr.map(csvCell).join(";"); }
  var CSV_HEAD = ["sessao", "participante", "dispositivo", "inicio", "situacao", "titulo", "resposta", "correta", "resultado", "tempo_s", "pediu_dica", "ouviu_audio", "trocas"];
  function csvRespostas(doc) {
    return (doc.respostas || []).map(function (a) {
      return csvRow([doc.sid, doc.participante, doc.dispositivo, fmtData(doc.inicio), a.n, a.titulo, a.escolhida, a.correta, a.acertou ? "segura" : "arriscada", a.tempo, a.dica ? "sim" : "nao", a.ouviu ? "sim" : "nao", a.trocas]);
    });
  }
  function csvSessao(doc) {
    var lines = [csvRow(CSV_HEAD)].concat(csvRespostas(doc));
    lines.push("");
    lines.push(csvRow(["hora", "evento", "detalhe"]));
    (doc.eventos || []).forEach(function (e) { lines.push(csvRow([fmtHora(e.t), e.tipo, e.detalhe])); });
    if (doc.notas) { lines.push(""); lines.push(csvRow(["observacoes_mentor", doc.notas])); }
    return lines.join("\r\n");
  }
  function csvTodas(list) {
    var lines = [csvRow(CSV_HEAD.concat(["observacoes_mentor"]))];
    list.forEach(function (doc) {
      (doc.respostas || []).forEach(function (a) {
        lines.push(csvRow([doc.sid, doc.participante, doc.dispositivo, fmtData(doc.inicio), a.n, a.titulo, a.escolhida, a.correta, a.acertou ? "segura" : "arriscada", a.tempo, a.dica ? "sim" : "nao", a.ouviu ? "sim" : "nao", a.trocas, doc.notas || ""]));
      });
    });
    return lines.join("\r\n");
  }

  /* ---------- telas ---------- */
  function viewInicio() {
    var emAndamento = S.session && S.session.status === "em_andamento";
    return '' +
      '<section class="hero">' +
        '<div class="hero-main">' +
          '<p class="eyebrow">Treino com ' + CENARIOS.length + ' situações</p>' +
          '<h1 id="view-title" tabindex="-1">Aprenda a reconhecer golpes antes que eles cheguem até você.</h1>' +
          '<p class="lede">Você vai ver mensagens, ligações e pagamentos parecidos com os de verdade. Em cada situação, escolha a atitude mais segura. Errar aqui não tem problema: é para isso que serve o treino.</p>' +
          '<form class="card start-form" id="start-form" novalidate>' +
            '<label for="nome">Como você gostaria de ser chamado(a)?</label>' +
            '<input id="nome" name="nome" type="text" autocomplete="given-name" placeholder="Digite seu nome" value="' + esc(S.name) + '">' +
            '<button class="btn btn-primary btn-lg" type="submit">' + (emAndamento ? 'Começar um treino novo ' : 'Começar o treino ') + ICON.arrow + '</button>' +
            (emAndamento ? '<button type="button" class="btn btn-outline btn-lg" data-action="continue">Continuar de onde parei (situação ' + (S.idx + 1) + ')</button>' : '') +
            '<p class="small muted">Leva cerca de 10 minutos.' + (canSpeak ? ' Você pode ouvir cada situação em voz alta.' : '') + ' Suas respostas ficam registradas para o seu mentor.</p>' +
          '</form>' +
        '</div>' +
        '<aside class="card how" aria-labelledby="como-funciona">' +
          '<h2 id="como-funciona">Como funciona</h2>' +
          '<ol class="steps">' +
            '<li><strong>Leia ou ouça a situação</strong><span>Uma mensagem, ligação ou pagamento parecido com os de verdade.</span></li>' +
            '<li><strong>Escolha e confirme</strong><span>Toque na alternativa mais segura e depois em Confirmar.</span></li>' +
            '<li><strong>Veja a explicação</strong><span>Você descobre os sinais do golpe e a regra de ouro para se proteger.</span></li>' +
          '</ol>' +
          '<h3>As situações do treino</h3>' +
          '<ul class="sit-list">' + CENARIOS.map(function (c, i) {
            return '<li><span><strong>' + (i + 1) + '.</strong> ' + esc(c.titulo) + '</span><span class="muted">' + esc(c.canalLabel) + '</span></li>';
          }).join("") + '</ul>' +
        '</aside>' +
      '</section>';
  }

  function simulacao(c) {
    if (c.canal === "chat") {
      return '<div class="device">' +
        '<div class="dev-head"><span class="avatar" aria-hidden="true">' + esc(c.iniciais) + '</span><div><strong>' + esc(c.contato) + '</strong><small>' + esc(c.numero) + '</small></div></div>' +
        '<div class="chat">' + c.falas.map(function (f) { return '<div class="bubble">' + esc(f) + '<time>' + esc(c.hora) + '</time></div>'; }).join("") + '</div>' +
        '</div>';
    }
    if (c.canal === "sms") {
      return '<div class="device">' +
        '<div class="sms-head"><small>Mensagem de texto de</small><strong>' + esc(c.contato) + '</strong></div>' +
        '<div class="sms-body"><span class="sms-time">Hoje, ' + esc(c.hora) + '</span>' + c.falas.map(function (f) { return '<div class="sms-bubble">' + esc(f) + '</div>'; }).join("") + '</div>' +
        '</div>';
    }
    if (c.canal === "ligacao") {
      return '<div class="device call">' +
        '<div class="call-top"><span class="call-muted">Chamada em andamento · ' + esc(c.hora) + '</span><span class="call-icon">' + ICON.phone + '</span><span class="call-name">' + esc(c.contato) + '</span><span class="call-muted">' + esc(c.numero) + '</span></div>' +
        '<div class="call-lines"><span class="call-muted"><strong>O que a pessoa diz:</strong></span>' + c.falas.map(function (f) { return '<div class="call-line">“' + esc(f) + '”</div>'; }).join("") + '</div>' +
        '</div>';
    }
    if (c.canal === "email") {
      return '<div class="device">' +
        '<div class="email-head"><div><span class="muted">De: </span><strong>' + esc(c.contato) + '</strong></div><div class="email-from">&lt;' + esc(c.numero) + '&gt;</div><div class="email-subj">' + esc(c.assunto) + '</div></div>' +
        '<div class="email-body">' + c.falas.map(function (f) { return '<p>' + esc(f) + '</p>'; }).join("") +
        '<span class="fake-link" aria-hidden="true">' + esc(c.linkTexto) + '</span>' +
        '<span class="link-dest">O botão leva para: ' + esc(c.linkUrl) + '</span></div>' +
        '</div>';
    }
    if (c.canal === "pessoa") {
      return '<div class="device scene">' +
        '<div class="scene-head"><span class="scene-icon">' + ICON.home + '</span><span>' + esc(c.contato) + '</span></div>' +
        c.falas.map(function (f) { return '<p>' + esc(f) + '</p>'; }).join("") +
        '</div>';
    }
    if (c.canal === "pix") {
      return '<div class="device">' +
        '<div class="dev-head"><div><strong>' + esc(c.contato) + '</strong><small>Confirmar Pix</small></div></div>' +
        '<div class="pix-amount"><span>Valor</span><strong>' + esc(c.valor) + '</strong></div>' +
        '<dl class="pix-fields">' + c.campos.map(function (kv) { return '<div><dt>' + esc(kv[0]) + '</dt><dd>' + esc(kv[1]) + '</dd></div>'; }).join("") + '</dl>' +
        '<div class="pix-cta" aria-hidden="true">Confirmar Pix</div>' +
        '</div>';
    }
    return "";
  }

  function viewCenario() {
    var c = CENARIOS[S.idx];
    var pct = Math.round(((S.idx + (S.answered ? 1 : 0)) / CENARIOS.length) * 100);
    var acertou = S.answered && S.sel === c.correct;

    var opts = c.options.map(function (text, i) {
      var isSel = S.sel === i, isCorrect = i === c.correct, state = "idle", tag = "";
      if (!S.answered && isSel) { state = "selected"; tag = '<span class="opt-tag">Selecionada. Agora toque em Confirmar.</span>'; }
      if (S.answered) {
        if (isCorrect) { state = "correct"; tag = '<span class="opt-tag">' + ICON.check + 'Atitude segura</span>'; }
        else if (isSel) { state = "wrong"; tag = '<span class="opt-tag">' + ICON.x + 'Sua escolha: arriscada</span>'; }
        else { state = "dim"; }
      }
      return '<button type="button" class="opt" id="opt-' + i + '" data-action="pick" data-i="' + i + '" data-state="' + state + '" aria-pressed="' + (isSel ? "true" : "false") + '"' + (S.answered ? " disabled" : "") + '>' +
        '<span class="opt-letter" aria-hidden="true">' + L[i] + '</span>' +
        '<span class="opt-body"><span class="opt-text"><span class="sr-only">Alternativa ' + L[i] + ': </span>' + esc(text) + '</span>' + tag + '</span>' +
        '</button>';
    }).join("");

    var confirmBlock = !S.answered ?
      '<div class="panel">' +
        '<button type="button" class="btn btn-primary btn-lg btn-block" id="btn-confirm" data-action="confirm"' + (S.sel === null ? " disabled" : "") + '>Confirmar minha resposta</button>' +
        '<p class="confirm-help">' + (S.sel === null ? "Primeiro, toque em uma das alternativas acima." : "Você ainda pode trocar de alternativa antes de confirmar.") + '</p>' +
      '</div>' : '';

    var feedback = S.answered ?
      '<section class="feedback" id="feedback" data-ok="' + (acertou ? "true" : "false") + '" aria-labelledby="fb-title">' +
        '<div class="fb-head"><span class="fb-icon">' + (acertou ? ICON.check : ICON.alert) + '</span><h2 id="fb-title" tabindex="-1">' + (acertou ? "Muito bem! Essa é a atitude mais segura." : "Atenção: essa escolha poderia levar ao golpe.") + '</h2></div>' +
        '<p>' + esc(c.explicacao) + '</p>' +
        '<div><h3>Sinais deste golpe</h3><ul>' + c.sinais.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") + '</ul></div>' +
        '<p class="rule"><strong>Regra de ouro: </strong>' + esc(c.regra) + '</p>' +
      '</section>' +
      '<button type="button" class="btn btn-primary btn-lg btn-block" id="btn-next" data-action="next">' + (S.idx < CENARIOS.length - 1 ? "Próxima situação " : "Ver meu resultado ") + ICON.arrow + '</button>' : '';

    return '' +
      '<div>' +
        '<div class="progress-row">' +
          '<span class="progress-label">Situação ' + (S.idx + 1) + ' de ' + CENARIOS.length + ' · ' + esc(c.titulo) + '</span>' +
          '<span class="save-state" id="save-state" role="status" data-state="' + S.saveState + '"><span class="save-icon">' + ((S.saveState === "ok" || S.saveState === "local") ? ICON.saved : "") + '</span><span class="save-text">' + esc(SAVE_TEXT[S.saveState] || "") + '</span></span>' +
        '</div>' +
        '<div class="bar" role="progressbar" aria-label="Progresso do treino" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      '</div>' +
      '<div class="stage">' +
        '<section class="sim" aria-label="Situação simulada">' +
          '<div class="channel">' + (CANAL_ICON[c.canal] || "") + '<span>' + esc(c.canalLabel) + '</span></div>' +
          '<p class="intro">' + esc(c.intro) + '</p>' +
          simulacao(c) +
        '</section>' +
        '<section class="decide" aria-labelledby="view-title">' +
          '<h1 class="question" id="view-title" tabindex="-1">' + esc(c.pergunta) + '</h1>' +
          '<div class="tools">' +
            (canSpeak ? '<button type="button" class="btn btn-outline" id="btn-listen" data-action="listen">' + ICON.speaker + (S.listened ? "Ouvir de novo" : "Ouvir em voz alta") + '</button>' : '') +
            '<button type="button" class="btn btn-hint" id="btn-hint" data-action="hint" aria-expanded="' + (S.hint ? "true" : "false") + '" aria-controls="hint-box">' + ICON.bulb + (S.hint ? "Dica aberta abaixo" : "Preciso de uma dica") + '</button>' +
          '</div>' +
          (S.hint ? '<p class="hint-box" id="hint-box"><strong>Dica: </strong>' + esc(c.dica) + '</p>' : '') +
          '<div class="options" role="group" aria-label="Alternativas">' + opts + '</div>' +
          confirmBlock +
          feedback +
        '</section>' +
      '</div>';
  }

  function viewResultado() {
    var resp = (S.session && S.session.respostas) || [];
    var score = resp.filter(segura).length;
    var msg = score === CENARIOS.length
      ? "Excelente! Você está atento(a) aos sinais de golpe. Continue desconfiando de pressa e de pedidos de dinheiro."
      : (score >= 4
        ? "Muito bom! Reveja as situações marcadas como arriscadas para ficar ainda mais seguro(a)."
        : "Vale a pena treinar de novo. Converse com seu mentor sobre as situações marcadas como arriscadas.");
    return '' +
      '<div class="result">' +
        '<section class="card">' +
          '<p class="eyebrow">Treino concluído</p>' +
          '<h1 id="view-title" tabindex="-1">Parabéns, ' + esc(S.session ? S.session.participante : S.name) + '!</h1>' +
          '<p class="score-line">Você escolheu a atitude segura em <strong>' + score + ' de ' + CENARIOS.length + '</strong> situações.</p>' +
          '<ul class="dots">' + resp.map(function (a) {
            return '<li class="dot" data-ok="' + (a.acertou ? "true" : "false") + '"><b>' + a.n + '</b>' + (a.acertou ? "Segura" : "Arriscada") + '<span class="sr-only">: ' + esc(a.titulo) + '</span></li>';
          }).join("") + '</ul>' +
          '<p class="muted">' + msg + '</p>' +
        '</section>' +
        '<section class="card">' +
          '<h2>Suas regras de ouro</h2>' +
          '<ol class="rules-list">' + CENARIOS.map(function (c) { return '<li>' + esc(c.regra) + '</li>'; }).join("") + '</ol>' +
        '</section>' +
        '<div class="actions">' +
          '<button type="button" class="btn btn-primary btn-lg" data-action="restart">Treinar de novo</button>' +
          '<a class="btn btn-outline btn-lg" href="#mentor">Mostrar ao meu mentor</a>' +
        '</div>' +
      '</div>';
  }

  function statsOf(doc) {
    var r = doc.respostas || [];
    var soma = 0, dicas = 0, audios = 0, trocas = 0;
    r.forEach(function (a) { soma += a.tempo || 0; if (a.dica) dicas++; if (a.ouviu) audios++; trocas += a.trocas || 0; });
    return { n: r.length, seguras: r.filter(segura).length, media: r.length ? Math.round(soma / r.length) : 0, dicas: dicas, audios: audios, trocas: trocas };
  }

  function viewMentor() {
    var list = allSessions();
    var head = '' +
      '<div class="mentor-head">' +
        '<div><p class="eyebrow">Área do mentor</p><h1 id="view-title" tabindex="-1">Avaliação do comportamento</h1>' +
        '<p class="muted">Cada treino fica registrado aqui: respostas, tempo para decidir, dicas pedidas e cada passo da pessoa.</p></div>' +
        '<button type="button" class="btn btn-outline" data-action="mentor-back">' + (S.prevView === "cenario" ? "Voltar ao treino" : (S.prevView === "resultado" ? "Voltar ao resultado" : "Voltar ao início")) + '</button>' +
      '</div>' +
      (!online ? '<p class="notice">Sem conexão com o servidor. Confira se ele está rodando (npm start).</p>' : '');

    if (!list.length) {
      return '<div class="mentor">' + head +
        '<section class="card empty"><h2>Ainda não há treinos registrados</h2>' +
        '<p class="muted">Quando alguém fizer o treino, as respostas aparecem aqui na hora, com tempo de resposta, dicas pedidas e o registro de cada passo.</p>' +
        '<button type="button" class="btn btn-primary" data-action="home">Abrir o treino</button></section></div>';
    }

    // visão geral
    var concl = list.filter(function (d) { return d.status === "concluido"; });
    var totalResp = 0, totalSeg = 0, somaT = 0;
    var porCen = CENARIOS.map(function () { return { n: 0, s: 0 }; });
    list.forEach(function (d) {
      (d.respostas || []).forEach(function (a) {
        totalResp++; somaT += a.tempo || 0;
        if (a.acertou) totalSeg++;
        var pc = porCen[a.n - 1]; if (pc) { pc.n++; if (a.acertou) pc.s++; }
      });
    });
    var overview = '' +
      '<section class="card overview" aria-labelledby="ov-title">' +
        '<h2 id="ov-title">Visão geral de todos os treinos</h2>' +
        '<div class="ov-grid">' +
          '<div class="kpis">' +
            '<div class="kpi"><span>Treinos</span><strong>' + list.length + '</strong></div>' +
            '<div class="kpi"><span>Concluídos</span><strong>' + concl.length + '</strong></div>' +
            '<div class="kpi"><span>Respostas seguras</span><strong>' + (totalResp ? Math.round((totalSeg / totalResp) * 100) : 0) + '%</strong></div>' +
            '<div class="kpi"><span>Tempo médio</span><strong>' + (totalResp ? Math.round(somaT / totalResp) : 0) + ' s</strong></div>' +
          '</div>' +
          '<ul class="bars" aria-label="Respostas seguras por situação">' + CENARIOS.map(function (c, i) {
            var pc = porCen[i], p = pc.n ? Math.round((pc.s / pc.n) * 100) : 0;
            return '<li><span>' + (i + 1) + '. ' + esc(c.titulo) + '</span><span class="val">' + (pc.n ? p + '% seguras (' + pc.s + ' de ' + pc.n + ')' : 'sem respostas') + '</span><span class="track"><span style="width:' + p + '%"></span></span></li>';
          }).join("") + '</ul>' +
        '</div>' +
      '</section>';

    var selId = S.mentorSel && list.some(function (d) { return d.sid === S.mentorSel; }) ? S.mentorSel : list[0].sid;
    var doc = list.filter(function (d) { return d.sid === selId; })[0];

    var sessList = '' +
      '<section class="sess-col" aria-labelledby="sess-title">' +
        '<h2 id="sess-title">Treinos</h2>' +
        '<ul class="sess-list">' + list.map(function (d) {
          var st = statsOf(d), run = d.status !== "concluido";
          return '<li><button type="button" class="sess-btn" id="sess-' + esc(d.sid) + '" data-action="select-session" data-sid="' + esc(d.sid) + '" aria-current="' + (d.sid === selId ? "true" : "false") + '">' +
            '<span class="sess-top"><span class="sess-name">' + esc(d.participante) + '</span>' +
            '<span class="pill ' + (run ? "pill-run" : "pill-done") + '">' + (run ? "Em andamento" : "Concluído") + '</span></span>' +
            '<span class="sess-meta">' + fmtData(d.inicio) + ' · ' + esc(d.dispositivo || "") + '</span>' +
            '<span class="sess-meta">' + st.seguras + ' de ' + st.n + ' seguras</span>' +
            '</button></li>';
        }).join("") + '</ul>' +
      '</section>';

    var st = statsOf(doc);
    var pontos = (doc.respostas || []).filter(function (a) { return !a.acertou; });
    var csv = csvSessao(doc);
    var draft = Object.prototype.hasOwnProperty.call(notesDraft, doc.sid) ? notesDraft[doc.sid] : (doc.notas || "");

    var detail = '' +
      '<section class="detail" aria-labelledby="det-title">' +
        '<div class="detail-head"><h2 id="det-title">' + esc(doc.participante) + '</h2>' +
          '<span class="muted small">Sessão ' + esc(doc.sid) + ' · ' + fmtData(doc.inicio) + ' · ' + esc(doc.dispositivo || "") + '</span></div>' +
        '<div class="stats">' +
          '<div class="stat"><span>Respostas seguras</span><strong>' + st.seguras + ' de ' + st.n + '</strong></div>' +
          '<div class="stat"><span>Tempo médio</span><strong>' + st.media + ' s</strong></div>' +
          '<div class="stat"><span>Pediu dica</span><strong>' + st.dicas + '×</strong></div>' +
          '<div class="stat"><span>Ouviu em voz alta</span><strong>' + st.audios + '×</strong></div>' +
          '<div class="stat"><span>Mudou de resposta</span><strong>' + st.trocas + '×</strong></div>' +
        '</div>' +
        (st.n ? '<div class="table-wrap"><table class="resp"><caption class="sr-only">Respostas por situação</caption><thead><tr>' +
          '<th scope="col">Nº</th><th scope="col">Situação</th><th scope="col">Resposta confirmada</th><th scope="col">Resultado</th><th scope="col" class="num">Tempo</th><th scope="col">Dica</th><th scope="col">Ouviu</th><th scope="col" class="num">Trocas</th>' +
          '</tr></thead><tbody>' + doc.respostas.map(function (a) {
            return '<tr><td class="num">' + a.n + '</td><td>' + esc(a.titulo) + '</td><td>' + esc(a.escolhida) + ') ' + esc(a.texto) + '</td>' +
              '<td><span class="pill ' + (a.acertou ? "pill-ok" : "pill-bad") + '">' + (a.acertou ? "Segura" : "Arriscada") + '</span></td>' +
              '<td class="num">' + a.tempo + ' s</td><td>' + (a.dica ? "Sim" : "Não") + '</td><td>' + (a.ouviu ? "Sim" : "Não") + '</td><td class="num">' + a.trocas + '</td></tr>';
          }).join("") + '</tbody></table></div>'
          : '<p class="card muted">Esta pessoa começou o treino, mas ainda não confirmou nenhuma resposta.</p>') +
        '<div class="two">' +
          '<div class="card panel">' +
            '<h3>Pontos para conversar</h3>' +
            (st.n && !pontos.length ? '<p class="all-ok">Todas as respostas foram seguras até agora.</p>' : '') +
            '<div class="points">' + pontos.map(function (a) {
              var cen = CENARIOS[a.n - 1];
              return '<div class="point"><strong>' + a.n + '. ' + esc(a.titulo) + '</strong>' + esc(a.regra || (cen ? cen.regra : '')) + '</div>';
            }).join("") + '</div>' +
            '<label for="mentor-notes">Observações do mentor</label>' +
            '<textarea id="mentor-notes" data-sid="' + esc(doc.sid) + '" rows="4" placeholder="Ex.: hesitou na situação do Pix; combinamos de sempre ligar antes de transferir.">' + esc(draft) + '</textarea>' +
            '<div class="actions"><button type="button" class="btn btn-primary" data-action="save-notes" data-sid="' + esc(doc.sid) + '">Salvar observações</button></div>' +
            '<p class="status-msg" id="notes-status" role="status"></p>' +
          '</div>' +
          '<div class="card panel">' +
            '<h3>Registro de eventos</h3>' +
            '<ol class="log">' + (doc.eventos || []).map(function (e) {
              return '<li><time>' + fmtHora(e.t) + '</time><span><strong>' + esc(e.tipo) + '</strong> ' + esc(e.detalhe) + '</span></li>';
            }).join("") + '</ol>' +
          '</div>' +
        '</div>' +
        '<div class="card panel">' +
          '<h3>Exportar para o especialista</h3>' +
          '<p class="muted small">Planilha em CSV (separada por ponto e vírgula). Abre no Excel e no Google Planilhas.</p>' +
          '<div class="actions">' +
            '<button type="button" class="btn btn-primary" data-action="download-one" data-sid="' + esc(doc.sid) + '">Baixar CSV deste treino</button>' +
            '<button type="button" class="btn btn-outline" data-action="download-all">Baixar CSV de todos os treinos</button>' +
            '<button type="button" class="btn btn-outline" data-action="copy-csv">Copiar CSV deste treino</button>' +
          '</div>' +
          '<p class="status-msg" id="export-status" role="status"></p>' +
          '<details class="csv-raw" id="csv-details"><summary>Ver o texto do CSV</summary><label class="sr-only" for="csv-text">Texto do CSV</label><textarea id="csv-text" readonly rows="8">' + esc(csv) + '</textarea></details>' +
        '</div>' +
      '</section>';

    S.mentorSel = selId;
    return '<div class="mentor">' + head + overview + '<div class="mentor-body">' + sessList + detail + '</div></div>';
  }

  /* ---------- render ---------- */
  function render(opts) {
    opts = opts || {};
    var html = S.view === "cenario" ? viewCenario() : S.view === "resultado" ? viewResultado() : S.view === "mentor" ? viewMentor() : viewInicio();
    var keepScroll = window.scrollY;
    app.innerHTML = html;
    document.getElementById("nav-home").setAttribute("aria-current", S.view === "inicio" ? "page" : "false");
    document.getElementById("nav-mentor").setAttribute("aria-current", S.view === "mentor" ? "page" : "false");
    if (opts.top) {
      window.scrollTo(0, 0);
      var t = document.getElementById("view-title");
      if (t) { try { t.focus({ preventScroll: true }); } catch (e) {} }
    } else {
      if (window.scrollY !== keepScroll) window.scrollTo(0, keepScroll);
      if (opts.focusId) {
        var f = document.getElementById(opts.focusId);
        if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
      }
    }
  }

  function refreshMentor() {
    if (S.view !== "mentor") return;
    var ae = document.activeElement;
    if (ae && (ae.id === "mentor-notes" || ae.id === "csv-text")) { mentorDirty = true; return; }
    render({ focusId: ae && ae.id ? ae.id : null });
  }

  /* ---------- ações ---------- */
  function deviceKind() {
    return (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) ? "celular" : "computador";
  }

  function stopSpeech() { if (canSpeak) { try { window.speechSynthesis.cancel(); } catch (e) {} } }

  function start(nome) {
    stopSpeech();
    var now = Date.now();
    var nm = (nome || "").trim() || "Visitante";
    S.name = nm;
    S.idx = 0; S.sel = null; S.changes = 0; S.hint = false; S.answered = false; S.listened = false; S.shownAt = now;
    S.session = {
      sid: "s" + now.toString(36) + Math.random().toString(36).slice(2, 6),
      participante: nm, dispositivo: deviceKind(), inicio: now, atualizado: now, fim: null,
      status: "em_andamento", total: CENARIOS.length, acertos: 0, respostas: [], eventos: [], notas: ""
    };
    S.view = "cenario";
    logEv("Sessão iniciada", "Participante: " + nm + " (" + S.session.dispositivo + ")");
    logEv("Situação exibida", "1. " + CENARIOS[0].titulo);
    render({ top: true });
  }

  // Retoma o treino em andamento; se o nome foi trocado na tela inicial, o treino passa a usar o novo.
  function continuar() {
    var antigo = S.session.participante;
    var nome = S.name.trim() || antigo;
    S.name = nome;
    S.view = "cenario";
    if (!S.answered) S.shownAt = Date.now();
    if (nome !== antigo) {
      S.session.participante = nome;
      logEv("Nome alterado", antigo + " → " + nome);
    }
    render({ top: true });
  }

  function pick(i) {
    if (S.answered || S.sel === i) return;
    if (S.sel !== null) S.changes++;
    S.sel = i;
    logEv("Marcou alternativa", L[i]);
    render({ focusId: "opt-" + i });
  }

  function confirmar() {
    if (S.sel === null || S.answered) return;
    var c = CENARIOS[S.idx], now = Date.now();
    var ok = S.sel === c.correct;
    var secs = Math.max(1, Math.round((now - S.shownAt) / 1000));
    S.answered = true;
    S.session.respostas.push({
      n: S.idx + 1, titulo: c.titulo, escolhida: L[S.sel], texto: c.options[S.sel], correta: L[c.correct],
      acertou: ok, tempo: secs, dica: S.hint, ouviu: S.listened, trocas: S.changes
    });
    S.session.acertos = S.session.respostas.filter(segura).length;
    logEv("Confirmou resposta", L[S.sel] + " (" + (ok ? "segura" : "arriscada") + ", " + secs + " s)");
    render();
    var fb = document.getElementById("feedback");
    var title = document.getElementById("fb-title");
    if (fb) { try { fb.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); } catch (e) { fb.scrollIntoView(); } }
    if (title) { try { title.focus({ preventScroll: true }); } catch (e) {} }
  }

  function dica() {
    if (S.hint) return;
    S.hint = true;
    logEv("Pediu dica", CENARIOS[S.idx].titulo);
    render({ focusId: "btn-hint" });
  }

  function ouvir() {
    var c = CENARIOS[S.idx];
    var txt = c.intro + " " + c.falas.join(" ") + " " + c.pergunta + " " +
      c.options.map(function (o, i) { return "Alternativa " + L[i] + ": " + o; }).join(" ");
    if (S.answered) txt += " " + c.explicacao;
    try {
      var u = new window.SpeechSynthesisUtterance(txt);
      u.lang = "pt-BR"; u.rate = 0.88;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {}
    S.listened = true;
    logEv("Ouviu em voz alta", c.titulo);
    render({ focusId: "btn-listen" });
  }

  function proxima() {
    stopSpeech();
    if (S.idx < CENARIOS.length - 1) {
      S.idx++; S.sel = null; S.changes = 0; S.hint = false; S.answered = false; S.listened = false; S.shownAt = Date.now();
      logEv("Situação exibida", (S.idx + 1) + ". " + CENARIOS[S.idx].titulo);
    } else {
      S.session.status = "concluido";
      S.session.fim = Date.now();
      logEv("Treino concluído", S.session.acertos + " de " + CENARIOS.length + " respostas seguras");
      S.view = "resultado";
    }
    render({ top: true });
  }

  function enterMentor() {
    stopSpeech();
    if (S.view !== "mentor") S.prevView = S.view;
    S.view = "mentor";
    render({ top: true });
  }
  function leaveMentor() {
    S.view = (S.prevView && S.prevView !== "mentor") ? S.prevView : "inicio";
    if (S.view === "cenario" && !S.answered) S.shownAt = Date.now() - 0;
    render({ top: true });
  }

  function flash(id, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  function saveNotes(sid) {
    var txt = Object.prototype.hasOwnProperty.call(notesDraft, sid) ? notesDraft[sid] : "";
    api("PATCH", "/" + sid, { notas: txt }).then(function () {
      if (S.session && S.session.sid === sid) S.session.notas = txt;
      if (sessions[sid]) sessions[sid].notas = txt;
      flash("notes-status", "Observações salvas.");
    }).catch(function () {
      flash("notes-status", "Não foi possível salvar agora. Confira a conexão e toque em Salvar de novo.");
    });
  }

  function selectedDoc() {
    var list = allSessions();
    return list.filter(function (d) { return d.sid === S.mentorSel; })[0] || list[0];
  }

  function nomeArquivo(base) {
    return base.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "treino";
  }

  function baixar(filename, csv) {
    var url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    flash("export-status", "Arquivo enviado para download.");
  }

  function copiarCsv() {
    var doc = selectedDoc();
    if (!doc) return;
    var csv = csvSessao(doc);
    var fallback = function () {
      var d = document.getElementById("csv-details"), t = document.getElementById("csv-text");
      if (d) d.open = true;
      if (t) { t.focus(); t.select(); }
      flash("export-status", "O texto do CSV está selecionado abaixo. Use Copiar no seu aparelho.");
    };
    try {
      navigator.clipboard.writeText(csv).then(function () { flash("export-status", "CSV copiado. Cole numa planilha ou mensagem."); }, fallback);
    } catch (e) { fallback(); }
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-action]");
    if (!el) return;
    var a = el.getAttribute("data-action");
    if (a === "pick") pick(parseInt(el.getAttribute("data-i"), 10));
    else if (a === "confirm") confirmar();
    else if (a === "hint") dica();
    else if (a === "listen") ouvir();
    else if (a === "next") proxima();
    else if (a === "continue") continuar();
    else if (a === "restart") { S.view = "inicio"; render({ top: true }); }
    else if (a === "home") {
      stopSpeech();
      if (location.hash === "#mentor") { S.prevView = "inicio"; location.hash = ""; }
      else { S.view = "inicio"; render({ top: true }); }
    }
    else if (a === "mentor-back") {
      if (location.hash === "#mentor") location.hash = ""; else leaveMentor();
    }
    else if (a === "select-session") {
      S.mentorSel = el.getAttribute("data-sid");
      render({ focusId: el.id });
      var det = document.getElementById("det-title");
      if (det && window.matchMedia && window.matchMedia("(max-width: 900px)").matches) {
        try { det.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }); } catch (e) {}
      }
    }
    else if (a === "save-notes") saveNotes(el.getAttribute("data-sid"));
    else if (a === "copy-csv") copiarCsv();
    else if (a === "download-one") {
      var d = selectedDoc();
      if (d) baixar("treino-seguro_" + nomeArquivo(d.participante) + "_" + fmtDataArquivo(d.inicio) + ".csv", csvSessao(d));
    }
    else if (a === "download-all") baixar("treino-seguro_todos_" + fmtDataArquivo() + ".csv", csvTodas(allSessions()));
    else if (a === "toggle-big") {
      var on = !document.documentElement.classList.contains("big");
      document.documentElement.classList.toggle("big", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
      try { localStorage.setItem(LS_BIG, on ? "1" : "0"); } catch (e) {}
    }
  });

  document.addEventListener("submit", function (ev) {
    if (ev.target && ev.target.id === "start-form") {
      ev.preventDefault();
      var inp = document.getElementById("nome");
      start(inp ? inp.value : "");
    }
  });

  document.addEventListener("input", function (ev) {
    var t = ev.target;
    if (t.id === "nome") S.name = t.value;
    if (t.id === "mentor-notes") notesDraft[t.getAttribute("data-sid")] = t.value;
  });

  document.addEventListener("focusout", function (ev) {
    if (mentorDirty && ev.target && (ev.target.id === "mentor-notes" || ev.target.id === "csv-text")) {
      setTimeout(function () {
        var ae = document.activeElement;
        if (ae && (ae.id === "mentor-notes" || ae.id === "csv-text")) return;
        mentorDirty = false;
        refreshMentor();
      }, 0);
    }
  });

  window.addEventListener("hashchange", function () {
    if (location.hash === "#mentor") enterMentor();
    else if (S.view === "mentor") leaveMentor();
  });

  /* ---------- início ---------- */
  try {
    if (localStorage.getItem(LS_BIG) === "1") {
      document.documentElement.classList.add("big");
      document.getElementById("btn-big").setAttribute("aria-pressed", "true");
    }
  } catch (e) {}

  if (location.hash === "#mentor") S.view = "mentor";
  render();
  syncSessions();
  setInterval(syncSessions, 3000);
})();
