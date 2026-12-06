// Reel 🆕 contagem "O que o ChatGPT não queria: 5 programas grátis que rodam IA sem internet" (Jan, GPT4All, llama.cpp, Open WebUI, Ollama; molde campeão clean, 06/12).
// Identidade: escritório à noite com cofre aberto e notebook brilhando; a tela mostra cada programa em janela genérica (sem logo); nº 1: comando que instala uma IA no PC.
// Violeta + dourado sobre grafite azulado. Mascote de fone violeta e cadeado no peito; ação: digitar sem ligar o wi-fi.
import make from "./_clean.js";
import { T, R, jan, cl, barra, digita, chat } from "./_t.js";
export default function (K) {
  const { THREE, S, box, mesh, M, E, MAS } = K;
  return make(K, {
    cores: { fundo: "#0d0f1a", parede: "#1f2238", piso: "#2b2e47", destaque: "#a78bfa", escuro: "#120f1f", ouro: "#ffc93c", selo: "IA SEM INTERNET" },
    cenario: () => { const g = new THREE.Group(); g.position.set(-2.6, .9, -1.7); S.add(g); box(.7, .5, .45, M("#3a3f55", { metalness: .4, roughness: .5 }), g, 0, .25, 0); box(.5, .32, .02, E("#a78bfa", .8), g, 0, .27, .235); mesh(new THREE.TorusGeometry(.09, .025, 8, 14, Math.PI), M("#c9ced9", { metalness: .6 }), g, .2, .55, 0); },
    telas: {
      gancho: (g, C, k) => { T(g, "SEM INTERNET", 128, 40, 24, "#fff"); R(g, 40, 62, 176, 6, "#a78bfa"); T(g, "5 PROGRAMAS GRÁTIS", 128, 100, 20 * (.7 + .3 * k), "#ffc93c"); T(g, "OFFLINE", 128, 132, 14 + 2 * Math.sin(k * 9), "#a78bfa"); },
      n5: (g, C, k) => { jan(g, "Jan", C.destaque); chat(g, C.destaque, "oi, tudo bem?", "Oi! Tudo ótimo.|Em que ajudo?", k); T(g, "SEM INTERNET", 200, 140, 9, "#5a6270"); },
      n4: (g, C, k) => { jan(g, "GPT4All", C.destaque); R(g, 34, 44, 188, 42, "#fff", 6); T(g, "🔒 SÓ NO SEU PC", 128, 65, 15, "#1b1f27"); for (let i = 0; i < 3; i++) { const u = cl(k * 2 - i * .3); g.globalAlpha = u; R(g, 40 + i * 62, 100, 52, 28, C.destaque, 6); T(g, "✓", 66 + i * 62, 114, 14, "#fff"); g.globalAlpha = 1; } },
      n3: (g, C, k) => { jan(g, "llama.cpp", C.destaque); R(g, 34, 44, 188, 80, "#0d1117", 5); ["modelo grande", "cabe no PC"].forEach((s, i) => T(g, s, 128, 62 + i * 28, 13, i ? "#ffc93c" : "#e6edf3")); barra(g, 50, 116, 156, 8, 1 - cl(k * 1.4) * .75, C.destaque, "#2a2f3a"); },
      n2: (g, C, k) => { jan(g, "Open WebUI", C.destaque); R(g, 22, 38, 56, 100, "#d9dfe9", 5); for (let i = 0; i < 4; i++) R(g, 28, 46 + i * 22, 44, 12, i === 0 ? C.destaque : "#fff", 4); R(g, 88, 38, 142, 100, "#fff", 5); R(g, 134, 48, 86, 22, "#d9dfe9", 8); T(g, "olá", 177, 59, 11, "#1b1f27"); if (k > .35) { R(g, 96, 80, 104, 34, C.destaque, 8); digita(g, "Oi! Pode falar.", 102, 97, 11, "#fff", (k - .35) * 2.2); } },
      n1: (g, C, k) => { jan(g, "Ollama", C.destaque, "#0d1117"); R(g, 22, 38, 212, 28, "#1c232d", 5); digita(g, "> instalar a IA no PC", 30, 52, 12, "#ffc93c", k * 1.6); barra(g, 34, 84, 188, 10, cl(k * 1.4 - .3), C.destaque, "#2a2f3a"); T(g, k > .8 ? "PRONTO. DESLIGA O WI-FI." : "BAIXANDO UMA VEZ...", 128, 116, 12, k > .8 ? "#34d399" : "#e6edf3"); },
    },
    acessorio: () => { const F = new THREE.Group(); F.position.set(0, 1.35, 0); MAS.corpo.add(F); const cm = M("#8b5cf6"); mesh(new THREE.TorusGeometry(.62, .05, 8, 24, Math.PI), M("#16181f"), F); for (const s of [-1, 1]) box(.12, .28, .22, cm, F, s * .62, -.05, 0);
      const L = new THREE.Group(); L.position.set(-.3, .1, .53); MAS.corpo.add(L); box(.2, .15, .06, M("#ffc93c"), L, 0, 0, 0); mesh(new THREE.TorusGeometry(.055, .018, 6, 12, Math.PI), M("#c9ced9"), L, 0, .075, 0); },
  });
}
