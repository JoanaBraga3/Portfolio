/* =========================================================
   FUNCIONAMENTO DO SITE
   ---------------------------------------------------------
   Este arquivo pega as informações de js/dados.js e monta
   a página. Normalmente você não precisa mexer aqui.
   ========================================================= */
{
  const $ = (id) => document.getElementById(id);

  // Protege os textos para que nenhum caractere especial quebre a página
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Desenhos dos azulejos (cada um cabe num quadrado de 100 x 100)
  const raios = (n, r1, r2) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, b = a + Math.PI / n, c = a - Math.PI / n;
    const p = (ang, r) => `${(50 + Math.cos(ang) * r).toFixed(1)} ${(50 + Math.sin(ang) * r).toFixed(1)}`;
    return `M${p(c, r1)} L${p(a, r2)} L${p(b, r1)}Z`;
  }).join(" ");
  const MOTIVOS = {
    coracao: `<path d="M50 86C20 64 8 46 14 30C20 14 40 12 50 28C60 12 80 14 86 30C92 46 80 64 50 86Z"/>`,
    folha: `<path d="M50 6C82 26 88 62 50 94C12 62 18 26 50 6Z"/><path d="M50 22V86M50 44L36 34M50 44L64 34M50 62L34 50M50 62L66 50" stroke="var(--cor)" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    estrela: `<path d="M50 4C55 38 62 45 96 50C62 55 55 62 50 96C45 62 38 55 4 50C38 45 45 38 50 4Z"/>`,
    sol: `<circle cx="50" cy="50" r="20"/><path d="${raios(12, 26, 46)}"/>`,
    ondas: `<circle cx="50" cy="72" r="7"/><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><path d="M34 56A22 22 0 0 1 66 56"/><path d="M22 44A38 38 0 0 1 78 44"/><path d="M10 32A54 54 0 0 1 90 32"/></g>`,
    lua: `<path d="M62 10A40 40 0 1 0 62 90A46 46 0 0 1 62 10Z"/><path d="M80 24l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/>`,
    flor: `<g>${[0, 90, 180, 270].map((r) => `<ellipse cx="50" cy="26" rx="14" ry="22" transform="rotate(${r} 50 50)"/>`).join("")}</g><circle cx="50" cy="50" r="10" fill="var(--cor)"/><circle cx="50" cy="50" r="6"/>`,
    disco: `<circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="30" fill="none" stroke="var(--cor)" stroke-width="1.5"/><circle cx="50" cy="50" r="22" fill="none" stroke="var(--cor)" stroke-width="1.5"/><circle cx="50" cy="50" r="12" fill="var(--cor)"/><circle cx="50" cy="50" r="3"/>`
  };
  const CORES = ["#2c4a86", "#2f5a3a", "#b8862a", "#6e1f2c", "#2f7a73", "#34452c", "#6d4a50", "#6f7a33"];
  const corDa = (p, i) => p.cor || CORES[i % CORES.length];
  const azulejo = (p, i) => `<span class="azulejo" style="--cor:${esc(corDa(p, i))}">${p.capa
    ? `<img src="${esc(p.capa)}" alt="" loading="lazy">`
    : `<svg viewBox="0 0 100 100" fill="#f3e6c8" color="#f3e6c8" aria-hidden="true">${MOTIVOS[p.motivo] || MOTIVOS.estrela}</svg>`}</span>`;

  // Estrelas espalhadas pela capa, em posições fixas para não pular a cada visita
  const POS = [[8, 22, 22], [18, 74, 14], [31, 15, 12], [46, 84, 26], [55, 20, 16], [88, 13, 20], [94, 58, 14], [72, 88, 18], [5, 52, 12], [42, 46, 10], [64, 66, 12]];
  $("estrelas").innerHTML = POS.map(([x, y, t], i) =>
    `<span class="estrela" style="left:${x}%;top:${y}%;width:${t}px;height:${t}px;animation-delay:${(i * 0.37).toFixed(2)}s"></span>`).join("");

  /* ---------- CAPA ---------- */
  const [primeiro, ...resto] = SITE.nome.split(" ");
  $("capa-nome").innerHTML = `<span>${esc(primeiro)}</span><span>${esc(resto.join(" "))}</span>`;
  $("capa-faco").textContent = SITE.oQueFaco;
  $("capa-chamada").innerHTML = `${esc(SITE.chamada)} <span class="seta" aria-hidden="true">↓</span>`;
  $("capa-foto").src = SITE.fotoCapa;
  $("capa-foto").alt = SITE.fotoCapaAlt;

  /* ---------- SOBRE ---------- */
  $("sobre-foto").src = SITE.fotoSobre;
  $("sobre-foto").alt = SITE.fotoSobreAlt;
  $("sobre-texto").innerHTML = SITE.apresentacao.map((p) => `<p>${esc(p)}</p>`).join("");

  const botoesContato = (escuro) => {
    const c = SITE.contatos;
    return [
      SITE.curriculoPdf && `<a class="botao ${escuro ? "escuro" : ""}" href="${esc(SITE.curriculoPdf)}" download>Baixar currículo (PDF)</a>`,
      c.linkedin && `<a class="botao contorno" href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`,
      c.instagram && `<a class="botao contorno" href="${esc(c.instagram)}" target="_blank" rel="noopener">Instagram ↗</a>`
    ].filter(Boolean).join("");
  };
  $("sobre-contatos").innerHTML = botoesContato(true);
  $("contato-links").innerHTML = botoesContato(false);
  $("contato-email").textContent = SITE.contatos.email;
  $("contato-email").href = "mailto:" + SITE.contatos.email;
  $("ano").textContent = new Date().getFullYear();

  $("lista-experiencias").innerHTML = SITE.experiencias.map((e) =>
    `<li><strong>${esc(e.cargo)}</strong><span class="quando">${esc(e.periodo)}</span><span class="onde">${esc(e.onde)}</span></li>`).join("");
  $("lista-formacao").innerHTML = SITE.formacao.map((f) =>
    `<li><strong>${esc(f.titulo)}</strong><span class="quando">${esc(f.periodo)}</span><span class="onde">${esc(f.onde)}</span></li>`).join("");
  $("lista-linguas").innerHTML = SITE.linguas.map((l) =>
    `<li><strong>${esc(l.lingua)}</strong><span class="onde">${esc(l.nivel)}</span></li>`).join("");
  $("lista-habilidades").innerHTML = SITE.habilidades.map((h) => `<li>${esc(h)}</li>`).join("");

  /* ---------- PASTAS ---------- */
  $("pastas").innerHTML = SITE.pastas.map((p, i) => `
    <button class="pasta revela" type="button" data-id="${esc(p.id)}" aria-label="Abrir a pasta ${esc(p.titulo)}">
      ${azulejo(p, i)}
      <span class="legenda"><span class="nome">${esc(p.titulo)}</span><b>${esc(p.cargo)}</b><span class="periodo">${esc(p.periodo)}</span></span>
    </button>`).join("");

  /* ---------- Transforma links em players incorporados ---------- */
  const codigo = (url, padrao) => (url.match(padrao) || [])[1];

  function itemHTML(item, fotosDaPasta) {
    const abrir = (rotulo) => `<a class="abrir" href="${esc(item.url)}" target="_blank" rel="noopener">${rotulo} ↗</a>`;
    const reserva = `<span class="reserva">Carregando conteúdo…</span>`;

    if (item.tipo === "instagram") {
      const id = codigo(item.url, /instagram\.com\/(?:p|reel|tv)\/([^/?#]+)/);
      return `<div><div class="embed social">${reserva}<iframe src="https://www.instagram.com/p/${esc(id)}/embed/" loading="lazy" title="Publicação no Instagram" allowtransparency="true"></iframe></div>${abrir("Ver no Instagram")}</div>`;
    }
    if (item.tipo === "tiktok") {
      const id = codigo(item.url, /video\/(\d+)/);
      return `<div><div class="embed social">${reserva}<iframe src="https://www.tiktok.com/embed/v2/${esc(id)}" loading="lazy" title="Vídeo no TikTok" allow="encrypted-media; fullscreen"></iframe></div>${abrir("Ver no TikTok")}</div>`;
    }
    if (item.tipo === "youtube") {
      const id = codigo(item.url, /(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
      return `<div><div class="embed video">${reserva}<iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}" loading="lazy" title="${esc(item.titulo || "Vídeo no YouTube")}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>${item.titulo ? `<p class="titulo-video">${esc(item.titulo)}</p>` : ""}${abrir("Ver no YouTube")}</div>`;
    }
    if (item.tipo === "spotify") {
      const m = item.url.match(/spotify\.com\/(episode|track|show|playlist|album)\/([\w]+)/) || [];
      return `<div><div class="embed audio">${reserva}<iframe src="https://open.spotify.com/embed/${esc(m[1])}/${esc(m[2])}" loading="lazy" title="Áudio no Spotify" allow="encrypted-media"></iframe></div>${abrir("Ouvir no Spotify")}</div>`;
    }
    if (item.tipo === "materia") {
      return `<a class="materia" href="${esc(item.url)}" target="_blank" rel="noopener">
        <span class="imagem">${item.imagem ? `<img src="${esc(item.imagem)}" alt="" loading="lazy">` : `<span>${esc(item.veiculo)}</span>`}</span>
        <span class="corpo"><b>${esc(item.titulo)}</b><small>Ler em ${esc(item.veiculo)} ↗</small></span></a>`;
    }
    if (item.tipo === "foto") {
      const n = fotosDaPasta.push(item) - 1;
      return `<button class="miniatura" type="button" data-foto="${n}" aria-label="Ampliar foto ${esc(item.legenda)}"><img src="${esc(item.mini || item.src)}" alt="${esc(item.alt || item.legenda)}" loading="lazy"></button>`;
    }
    return "";
  }

  // Escolhe a grade certa conforme o tipo de conteúdo do grupo
  const classeGrade = (itens) => {
    const t = itens[0]?.tipo;
    return { instagram: "grade-social", tiktok: "grade-social", youtube: "grade-video", spotify: "grade-audio", materia: "grade-materias", foto: "grade-fotos" }[t] || "grade-materias";
  };

  /* ---------- Abrir e fechar pastas ---------- */
  let fotosAbertas = [];
  let ultimoFoco = null;

  function abrirPasta(id) {
    const i = SITE.pastas.findIndex((p) => p.id === id);
    const p = SITE.pastas[i];
    if (!p) return fecharPasta();
    fotosAbertas = [];
    const blocos = p.blocos.length
      ? p.blocos.map((b) => `<h3>${esc(b.titulo)}</h3><div class="${classeGrade(b.itens)}">${b.itens.map((it) => itemHTML(it, fotosAbertas)).join("")}</div>`).join("")
      : `<h3>Conteúdos</h3><p class="vazio">Os conteúdos desta pasta vão aparecer aqui em breve.</p>`;

    $("painel-faixa").style.setProperty("--cor", corDa(p, i));
    $("painel-faixa").innerHTML = `
      <div class="conteudo cabeca">
        <div>
          <h2 id="painel-titulo">${esc(p.titulo)}</h2>
          <div class="meta"><span>${esc(p.cargo)}</span><span>${esc(p.periodo)}</span></div>
          <p class="intro">${esc(p.resumo)}</p>
        </div>
        ${p.fazia.length ? `<ul class="fez">${p.fazia.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      </div>`;
    $("painel-conteudo").innerHTML = `
      ${blocos}
      <div class="rodape-painel"><button class="botao escuro" type="button" data-voltar>← Voltar aos trabalhos</button></div>`;

    ultimoFoco = document.activeElement;
    $("painel").classList.add("aberto");
    $("painel").scrollTop = 0;
    document.body.style.overflow = "hidden";
    $("painel-voltar").focus();
  }

  function fecharPasta() {
    if (!$("painel").classList.contains("aberto")) return;
    $("painel").classList.remove("aberto");
    document.body.style.overflow = "";
    setTimeout(() => { $("painel-conteudo").innerHTML = ""; $("painel-faixa").innerHTML = ""; }, 400); // para os vídeos ao fechar
    if (ultimoFoco) ultimoFoco.focus();
  }

  // O endereço da pasta fica no link (ex.: site/#pasta-inea), assim dá para mandar uma pasta direto
  const rota = () => {
    const h = location.hash.replace("#", "");
    if (h.startsWith("pasta-")) abrirPasta(h.slice(6)); else fecharPasta();
  };
  const sairDaPasta = () => {
    history.pushState(null, "", "#trabalhos");
    fecharPasta();
  };

  $("pastas").addEventListener("click", (e) => {
    const b = e.target.closest(".pasta");
    if (b) location.hash = "pasta-" + b.dataset.id;
  });
  $("painel-voltar").addEventListener("click", sairDaPasta);
  $("painel").addEventListener("click", (e) => {
    if (e.target.closest("[data-voltar]")) sairDaPasta();
    const m = e.target.closest(".miniatura");
    if (m) abrirFoto(Number(m.dataset.foto));
  });
  window.addEventListener("hashchange", rota);

  /* ---------- VISUALIZADOR DE FOTOS ---------- */
  let fotoAtual = 0;
  const vis = $("visualizador");

  function mostrarFoto(n) {
    fotoAtual = (n + fotosAbertas.length) % fotosAbertas.length;
    const f = fotosAbertas[fotoAtual];
    $("vis-img").src = f.src;
    $("vis-img").alt = f.alt || f.legenda || "";
    $("vis-legenda").textContent = `${f.legenda || ""}  ·  ${fotoAtual + 1} de ${fotosAbertas.length}`;
  }
  function abrirFoto(n) {
    vis.classList.add("aberto");
    mostrarFoto(n);
    $("vis-fechar").focus();
  }
  function fecharFoto() {
    vis.classList.remove("aberto");
    const m = document.querySelector(`.miniatura[data-foto="${fotoAtual}"]`);
    if (m) m.focus();
  }
  $("vis-fechar").addEventListener("click", fecharFoto);
  $("vis-anterior").addEventListener("click", () => mostrarFoto(fotoAtual - 1));
  $("vis-proxima").addEventListener("click", () => mostrarFoto(fotoAtual + 1));
  vis.addEventListener("click", (e) => { if (e.target === vis || e.target.tagName === "FIGURE") fecharFoto(); });

  // Deslizar o dedo para os lados no celular
  let toqueX = null;
  vis.addEventListener("touchstart", (e) => { toqueX = e.touches[0].clientX; }, { passive: true });
  vis.addEventListener("touchend", (e) => {
    if (toqueX === null) return;
    const d = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(d) > 50) mostrarFoto(fotoAtual + (d < 0 ? 1 : -1));
    toqueX = null;
  });

  // Teclado: Esc fecha, setas passam as fotos
  document.addEventListener("keydown", (e) => {
    if (vis.classList.contains("aberto")) {
      if (e.key === "Escape") fecharFoto();
      if (e.key === "ArrowLeft") mostrarFoto(fotoAtual - 1);
      if (e.key === "ArrowRight") mostrarFoto(fotoAtual + 1);
    } else if (e.key === "Escape" && $("painel").classList.contains("aberto")) {
      sairDaPasta();
    }
  });

  /* ---------- Menu muda de cor depois da capa ---------- */
  const menu = $("menu");
  const aoRolar = () => menu.classList.toggle("rolou", window.scrollY > window.innerHeight * 0.7);
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  /* ---------- Animações suaves ao rolar ---------- */
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visivel"); observador.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".revela").forEach((el, i) => {
    el.style.transitionDelay = (el.classList.contains("pasta") ? (i % 3) * 0.08 : 0) + "s";
    observador.observe(el);
  });

  rota(); // abre uma pasta se o link já vier com #pasta-...
}
