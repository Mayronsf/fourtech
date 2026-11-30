/*
 * FOURTECH v2 — o "F" em 3D (hero e fecho da home).
 *
 * Carregado sob demanda por js/home.js (initSimbolo3D), só com WebGL disponível e sem
 * "reduzir movimento" nem economia de dados. Sem isso fica a imagem/SVG que já está na vaga.
 *
 * O F usa a geometria do símbolo (#i-mark): duas peças (barra de cima; barra de baixo com a
 * haste). Cada peça tem moldura metálica, um degrau interno e um painel de vidro rebaixado,
 * como no render do hero. Cor: gradiente da marca, #0033FF → #4CC9FA, na diagonal.
 *
 * Opções de montar(vaga, op):
 *   tema      "claro" (fundo branco, hero) | "escuro" (fundo escuro, fecho)
 *   entrada   "tempo"   as peças se encaixam logo que o F aparece (hero)
 *             "rolagem" as peças se encaixam conforme a vaga sobe na tela (fecho)
 *   giro      true: o F gira um pouco conforme a vaga sai pelo alto da tela (hero)
 *   aoPronto, aoFalhar
 *
 * Em qualquer caso: balanço leve, inclina na direção do mouse e gira ao arrastar (mouse ou dedo),
 * com inércia. No celular a rolagem vertical continua livre (touch-action: pan-y na vaga).
 */
import * as THREE from "./vendor/three.module.min.js";

/* ---------- Geometria do símbolo (coordenadas do SVG, 0–100, y para baixo) ---------- */
var PECAS = [
  [[0, 35.3], [78, 0], [78, 20.8], [0, 55.5]],                                  // barra de cima
  [[0, 63.5], [66.1, 35.2], [66.1, 55.5], [20, 74.6], [20, 90.6], [0, 100]]    // barra de baixo + haste
];
var CENTRO = [39, 50];
var AZUL_A = new THREE.Color("#0033FF");
var AZUL_B = new THREE.Color("#4CC9FA");
var BRANCO = new THREE.Color("#ffffff");

function area(p) {
  var a = 0;
  for (var i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; }
  return a / 2;
}

// Desloca o contorno para dentro em "d" (cada aresta anda pela normal; vértice = cruzamento das retas)
function recuar(p, d) {
  var n = p.length, s = area(p) > 0 ? 1 : -1;
  var linhas = p.map(function (a, i) {
    var b = p[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    return { x: a[0] - dy / L * s * d, y: a[1] + dx / L * s * d, dx: dx, dy: dy };
  });
  return p.map(function (_, i) {
    var A = linhas[(i - 1 + n) % n], B = linhas[i];
    var den = A.dx * B.dy - A.dy * B.dx;
    var t = ((B.x - A.x) * B.dy - (B.y - A.y) * B.dx) / den;
    return [A.x + A.dx * t, A.y + A.dy * t];
  });
}

// SVG (y para baixo) → Three (y para cima), centrado
function forma(p, buraco) {
  var conv = function (q) { return new THREE.Vector2(q[0] - CENTRO[0], -(q[1] - CENTRO[1])); };
  var s = new THREE.Shape(p.map(conv));
  if (buraco) s.holes.push(new THREE.Path(buraco.map(conv)));
  return s;
}

function extrudar(shape, prof, bisel, z) {
  var g = new THREE.ExtrudeGeometry(shape, {
    depth: prof, curveSegments: 1, steps: 1,
    bevelEnabled: true, bevelThickness: bisel * 1.25, bevelSize: bisel, bevelOffset: -bisel, bevelSegments: 5
  });
  g.translate(0, 0, -prof / 2 + (z || 0));
  return g;
}

// Normais suaves só onde o ângulo entre faces é pequeno: bisel arredondado, quinas firmes
function normaisVincadas(geo, angulo) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  var pos = geo.attributes.position, n = pos.count, lim = Math.cos(angulo), fn = [];
  var a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (var f = 0; f < n / 3; f++) {
    a.fromBufferAttribute(pos, f * 3); b.fromBufferAttribute(pos, f * 3 + 1); c.fromBufferAttribute(pos, f * 3 + 2);
    fn.push(c.sub(b).cross(a.sub(b)).normalize().clone());
  }
  var mapa = new Map();
  for (var i = 0; i < n; i++) {
    var k = Math.round(pos.getX(i) * 1e3) + "," + Math.round(pos.getY(i) * 1e3) + "," + Math.round(pos.getZ(i) * 1e3);
    if (!mapa.has(k)) mapa.set(k, []);
    mapa.get(k).push(i);
  }
  var out = new Float32Array(n * 3), soma = new THREE.Vector3();
  mapa.forEach(function (lista) {
    lista.forEach(function (i) {
      var mine = fn[(i / 3) | 0];
      soma.set(0, 0, 0);
      lista.forEach(function (j) { var o = fn[(j / 3) | 0]; if (mine.dot(o) > lim) soma.add(o); });
      soma.normalize();
      out[i * 3] = soma.x; out[i * 3 + 1] = soma.y; out[i * 3 + 2] = soma.z;
    });
  });
  geo.setAttribute("normal", new THREE.BufferAttribute(out, 3));
  return geo;
}

// Gradiente da marca na diagonal (de baixo-esquerda para cima-direita), gravado nos vértices
function pintar(geo, clarear) {
  var pos = geo.attributes.position, cor = new Float32Array(pos.count * 3), c = new THREE.Color();
  var dx = 78, dy = 100, L2 = dx * dx + dy * dy;
  for (var i = 0; i < pos.count; i++) {
    var x = pos.getX(i) + CENTRO[0], y = pos.getY(i) + (100 - CENTRO[1]);
    var t = Math.min(1, Math.max(0, (x * dx + y * dy) / L2));
    c.copy(AZUL_A).lerp(AZUL_B, Math.pow(t, 1.15));
    if (clarear) c.lerp(BRANCO, clarear);
    cor[i * 3] = c.r; cor[i * 3 + 1] = c.g; cor[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cor, 3));
  return geo;
}

function peca(p) {
  var vinco = Math.PI / 5;
  return {
    // Moldura externa, grossa
    moldura: pintar(normaisVincadas(extrudar(forma(p, recuar(p, 3.4)), 13, 1.4), vinco)),
    // Degrau: anel mais baixo logo dentro da moldura (o "chanfro duplo" do render)
    degrau: pintar(normaisVincadas(extrudar(forma(recuar(p, 3.4), recuar(p, 5.2)), 9, 0.6), vinco), 0.06),
    // Painel de vidro, bem rebaixado
    painel: pintar(normaisVincadas(extrudar(forma(recuar(p, 5.2)), 4, 0.5), vinco), 0.2)
  };
}

/* ---------- Estúdio: reflexos do metal (gerado no navegador, sem arquivo de imagem) ---------- */
var ESTUDIOS = {
  escuro: {
    ceu: [[0, "#eaf5ff"], [0.16, "#8fcbff"], [0.34, "#2f7dff"], [0.52, "#0d3bb0"], [0.72, "#06143a"], [1, "#010309"]],
    luzes: [
      { p: [-4, 5, 5], s: [6, 3.5], c: "#ffffff", f: 5 },
      { p: [6.5, 0.5, -0.5], s: [1.4, 9], c: "#9fdcff", f: 6 },
      { p: [-6.5, -1, 1], s: [1, 7], c: "#3d7bff", f: 3 },
      { p: [0, 8, -2], s: [12, 4], c: "#ffffff", f: 2.2 },
      { p: [0, -4, 6.5], s: [9, 1.6], c: "#1a63f0", f: 1.6 },
      { p: [-1.5, 2.2, 8], s: [5, 2.2], c: "#dff1ff", f: 2.4 },
      { p: [3, -1.2, 7.5], s: [2.2, 4], c: "#4cc9fa", f: 1.6 }
    ]
  },
  // Fundo branco: céu claro e faixas de luz fortes, para o cromado azul do render do hero
  claro: {
    ceu: [[0, "#ffffff"], [0.2, "#eef5ff"], [0.4, "#a9c8f5"], [0.5, "#3f78e6"], [0.62, "#163c9e"], [0.8, "#0a1d55"], [1, "#d9e6f7"]],
    luzes: [
      { p: [-4, 4.5, 5], s: [7, 3], c: "#ffffff", f: 4 },
      { p: [6, 1, 2], s: [1.2, 10], c: "#ffffff", f: 5 },
      { p: [-6.5, 0, 2], s: [1, 8], c: "#bfe6ff", f: 3 },
      { p: [0, 7, 1], s: [12, 3], c: "#ffffff", f: 2.4 },
      { p: [-1, 1.5, 8], s: [6, 1.4], c: "#ffffff", f: 2 },
      { p: [2.5, -2, 7.5], s: [1.6, 5], c: "#7fd4ff", f: 2.2 },
      { p: [0, -6, 3], s: [10, 3], c: "#1a63f0", f: 1.2 }
    ]
  }
};

function estudio(renderer, nome) {
  var cfg = ESTUDIOS[nome] || ESTUDIOS.escuro;
  var cena = new THREE.Scene();
  var tela = document.createElement("canvas");
  tela.width = 8; tela.height = 512;
  var ctx = tela.getContext("2d"), gr = ctx.createLinearGradient(0, 0, 0, 512);
  cfg.ceu.forEach(function (s) { gr.addColorStop(s[0], s[1]); });
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 8, 512);
  var tex = new THREE.CanvasTexture(tela);
  tex.colorSpace = THREE.SRGBColorSpace;
  cena.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide })));
  // Caixas de luz: valores acima de 1 viram brilho forte no mapa de reflexo
  cfg.luzes.forEach(function (l) {
    var m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
    m.color.set(l.c).multiplyScalar(l.f);
    var plano = new THREE.Mesh(new THREE.PlaneGeometry(l.s[0], l.s[1]), m);
    plano.position.set(l.p[0], l.p[1], l.p[2]);
    plano.lookAt(0, 0, 0);
    cena.add(plano);
  });
  var pmrem = new THREE.PMREMGenerator(renderer);
  var env = pmrem.fromScene(cena, 0.03).texture;
  pmrem.dispose();
  return env;
}

function materiais(tema) {
  var claro = tema === "claro";
  return {
    metal: new THREE.MeshPhysicalMaterial({
      vertexColors: true, metalness: claro ? 0.85 : 0.62, roughness: claro ? 0.14 : 0.24,
      clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: claro ? 1.15 : 1.35
    }),
    degrau: new THREE.MeshPhysicalMaterial({
      vertexColors: true, metalness: 0.9, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.2
    }),
    vidro: new THREE.MeshPhysicalMaterial({
      vertexColors: true, metalness: 0.15, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.02,
      emissive: new THREE.Color(claro ? "#0a2a8a" : "#0b3ab8"), emissiveIntensity: claro ? 0.25 : 0.35,
      envMapIntensity: 1.6
    })
  };
}

/* ---------- Montagem ---------- */
var damp = THREE.MathUtils.damp;
var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
var suave = function (t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); };
var geometrias = null; // as duas peças são as mesmas no hero e no fecho

/**
 * @param {HTMLElement} vaga  caixa do F (a tela de desenho transborda dela para o F girar sem cortar)
 * @returns {Function} desmontar
 */
export function montar(vaga, op) {
  op = op || {};
  var tema = op.tema || "escuro", entrada = op.entrada || "rolagem";
  var SOBRA = { x: 0.7, y: 0.4 };
  var canvas = document.createElement("canvas");
  canvas.className = "f3d-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.left = -SOBRA.x * 100 + "%";
  canvas.style.top = -SOBRA.y * 100 + "%";
  canvas.style.width = (1 + 2 * SOBRA.x) * 100 + "%";
  canvas.style.height = (1 + 2 * SOBRA.y) * 100 + "%";

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    if (op.aoFalhar) op.aoFalhar();
    return function () {};
  }
  vaga.appendChild(canvas);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = tema === "claro" ? 1 : 1.05;

  var cena = new THREE.Scene();
  cena.environment = estudio(renderer, tema);
  var luz = new THREE.DirectionalLight("#ffffff", tema === "claro" ? 1.2 : 1.6);
  luz.position.set(-3, 5, 6);
  var contra = new THREE.DirectionalLight("#4cc9fa", 0.8);
  contra.position.set(5, -2, -3);
  cena.add(luz, contra);

  var mat = materiais(tema);
  var raiz = new THREE.Group();        // rotação geral (repouso, mouse, arrasto)
  var escala = new THREE.Group();      // de unidades do SVG para a cena
  escala.scale.setScalar(0.01);
  raiz.add(escala);
  cena.add(raiz);

  geometrias = geometrias || PECAS.map(peca);
  var pecas = geometrias.map(function (g) {
    var grupo = new THREE.Group();
    grupo.add(new THREE.Mesh(g.moldura, mat.metal), new THREE.Mesh(g.degrau, mat.degrau), new THREE.Mesh(g.painel, mat.vidro));
    escala.add(grupo);
    return grupo;
  });

  var camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);

  /* ---------- Estado ---------- */
  var estado = { rx: 0, ry: 0, sep: 1, pronto: false, visto: false };
  var arrasto = { ry: 0, rx: 0, v: 0, ativo: false, x: 0, y: 0, t: 0 };
  var ponteiro = { x: 0, y: 0, ativo: false };
  var visivel = false, raf = 0, inicio = 0, ultimo = 0, vivo = true;
  var w = 0, h = 0;
  var celular = window.matchMedia("(pointer: coarse)").matches;

  function medir() {
    var r = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, celular ? 1.6 : 2);
    var cw = Math.max(2, Math.round(r.width * dpr)), ch = Math.max(2, Math.round(r.height * dpr));
    // Teto de pixels: telas grandes não precisam de mais que isso para um objeto deste tamanho
    var k = Math.min(1, (celular ? 1100 : 1600) / Math.max(cw, ch));
    cw = Math.round(cw * k); ch = Math.round(ch * k);
    if (cw === w && ch === h) return;
    w = cw; h = ch;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    var tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    // Altura do F (1.0) ocupa a altura da vaga; a tela tem 1 + 2·sobra dessa altura
    var dist = Math.max((1 + 2 * SOBRA.y) / (2 * tan), ((1 + 2 * SOBRA.x) * 0.82) / camera.aspect / (2 * tan));
    camera.position.set(0, 0, dist);
    camera.updateProjectionMatrix();
  }

  // Rolagem: 0 = a vaga acabou de aparecer embaixo; 1 = o F chegou perto do meio da tela
  function chegada() {
    var r = vaga.getBoundingClientRect(), vh = window.innerHeight || 1;
    return clamp((vh - (r.top + r.height / 2)) / (vh * 0.55), 0, 1);
  }
  // Saída: 0 = F no lugar; 1 = o centro do F passou do alto da tela
  function saida() {
    var r = vaga.getBoundingClientRect(), vh = window.innerHeight || 1;
    return clamp((vh * 0.5 - (r.top + r.height / 2)) / vh, 0, 1);
  }

  function quadro(agora) {
    raf = 0;
    if (!vivo || !visivel || document.hidden) return;
    if (!inicio) inicio = agora;
    var dt = Math.min((agora - (ultimo || agora)) / 1000, 0.05);
    ultimo = agora;
    var t = (agora - inicio) / 1000;
    var p = entrada === "tempo" ? suave((t - 0.15) / 1.7) : suave(chegada());
    var s = op.giro ? saida() : 0;

    // Arrasto com inércia; volta devagar para a pose de repouso
    if (!arrasto.ativo) {
      arrasto.ry += arrasto.v * dt;
      arrasto.v = damp(arrasto.v, 0, 2.6, dt);
      arrasto.ry = damp(arrasto.ry, 0, 0.8, dt);
      arrasto.rx = damp(arrasto.rx, 0, 1.6, dt);
    }
    var px = ponteiro.ativo ? ponteiro.x : 0, py = ponteiro.ativo ? ponteiro.y : 0;
    var alvoRx = 0.05 * Math.sin(0.31 * t + 1.3) + 0.12 * py + arrasto.rx + s * 0.35;
    var alvoRy = -0.18 + 0.2 * Math.sin(0.42 * t) + 0.22 * px + arrasto.ry + (1 - p) * -1.1 + s * 1.5;
    var alvoSep = 1 - p;

    if (!estado.pronto) { estado.rx = alvoRx; estado.ry = alvoRy; estado.sep = alvoSep; estado.pronto = true; }
    else {
      estado.rx = damp(estado.rx, alvoRx, 6, dt);
      estado.ry = damp(estado.ry, alvoRy, 6, dt);
      estado.sep = damp(estado.sep, alvoSep, 5, dt);
    }

    raiz.rotation.set(estado.rx, estado.ry, 0);
    raiz.position.y = 0.025 * Math.sin(0.7 * t);
    var k = estado.sep;
    // Barra de cima chega pela direita, à frente; a de baixo pela esquerda, por trás
    pecas[0].position.set(52 * k, 10 * k, 34 * k);
    pecas[0].rotation.set(-0.35 * k, 0.75 * k, 0.18 * k);
    pecas[1].position.set(-52 * k, -14 * k, -30 * k);
    pecas[1].rotation.set(0.35 * k, -0.75 * k, 0.18 * k);

    medir();
    renderer.render(cena, camera);
    if (!estado.visto) { estado.visto = true; canvas.classList.add("is-on"); if (op.aoPronto) op.aoPronto(); }
    raf = requestAnimationFrame(quadro);
  }
  function tocar() { if (!raf && vivo && visivel && !document.hidden) { ultimo = 0; raf = requestAnimationFrame(quadro); } }

  /* ---------- Entradas ---------- */
  function aoMover(e) {
    if (e.pointerType !== "mouse") return;
    var r = vaga.getBoundingClientRect();
    ponteiro.x = clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2), -1, 1);
    ponteiro.y = clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2), -1, 1);
    ponteiro.ativo = true;
  }
  function aoApertar(e) {
    arrasto.ativo = true; arrasto.x = e.clientX; arrasto.y = e.clientY; arrasto.v = 0; arrasto.t = performance.now();
    vaga.classList.add("is-grabbing");
    if (vaga.setPointerCapture) { try { vaga.setPointerCapture(e.pointerId); } catch (x) { /* ok */ } }
  }
  function aoArrastar(e) {
    if (!arrasto.ativo) return;
    var agora = performance.now(), dt = Math.max(1, agora - arrasto.t) / 1000;
    var dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y;
    var giro = dx * 0.012;
    arrasto.ry += giro;
    if (e.pointerType === "mouse") arrasto.rx = clamp(arrasto.rx + dy * 0.004, -0.5, 0.5);
    arrasto.v = giro / dt;
    arrasto.x = e.clientX; arrasto.y = e.clientY; arrasto.t = agora;
    if (op.aoArrastar) op.aoArrastar();
  }
  function aoSoltar() {
    if (!arrasto.ativo) return;
    arrasto.ativo = false;
    arrasto.v = clamp(arrasto.v, -14, 14);
    vaga.classList.remove("is-grabbing");
  }

  window.addEventListener("pointermove", aoMover, { passive: true });
  vaga.addEventListener("pointerdown", aoApertar);
  vaga.addEventListener("pointermove", aoArrastar);
  vaga.addEventListener("pointerup", aoSoltar);
  vaga.addEventListener("pointercancel", aoSoltar);
  document.addEventListener("visibilitychange", tocar);
  window.addEventListener("resize", medir);

  var io = new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; tocar(); }, { rootMargin: "20% 0px" });
  io.observe(vaga);

  canvas.addEventListener("webglcontextlost", function (e) {
    e.preventDefault();
    desmontar();
    if (op.aoFalhar) op.aoFalhar();
  });

  function desmontar() {
    if (!vivo) return;
    vivo = false;
    cancelAnimationFrame(raf);
    io.disconnect();
    window.removeEventListener("pointermove", aoMover);
    window.removeEventListener("resize", medir);
    document.removeEventListener("visibilitychange", tocar);
    vaga.removeEventListener("pointerdown", aoApertar);
    vaga.removeEventListener("pointermove", aoArrastar);
    vaga.removeEventListener("pointerup", aoSoltar);
    vaga.removeEventListener("pointercancel", aoSoltar);
    renderer.dispose();
    canvas.remove();
  }
  return desmontar;
}
