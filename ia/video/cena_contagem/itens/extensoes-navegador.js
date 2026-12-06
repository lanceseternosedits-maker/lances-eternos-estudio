// Reel 🆕 contagem "O que o YouTube não queria: 5 extensões grátis pro navegador" (Return YouTube Dislike, SponsorBlock, Bitwarden, Dark Reader, uBlock Origin; molde campeão clean, 06/12).
// Identidade: azul-petróleo + dourado sobre grafite azulado; telas genéricas (sem logo do YouTube nem das extensões). Mascote de gorro de lã com pompom.
import make from "./_clean.js";
import { T, R, jan, cl, barra } from "./_t.js";
export default function (K) {
  const { THREE, S, box, mesh, M, MAS } = K;
  return make(K, {
    cores: { fundo: "#0d1519", parede: "#1f3a44", piso: "#2c4650", destaque: "#2fb6d0", escuro: "#0c1a20", ouro: "#ffc93c", selo: "EXTENSÕES GRÁTIS" },
    cenario: () => { const g = new THREE.Group(); g.position.set(-2.6, .9, -1.7); S.add(g); mesh(new THREE.CylinderGeometry(.16, .13, .2, 16), M("#e8e2d8"), g, 0, .1, 0); mesh(new THREE.TorusGeometry(.1, .03, 8, 14), M("#e8e2d8"), g, .17, .11, 0); mesh(new THREE.CylinderGeometry(.13, .13, .02, 16), M("#4a2c1a"), g, 0, .2, 0); },
    telas: {
      gancho: (g, C, k) => { T(g, "SEM ANÚNCIO", 128, 46, 28, "#fff"); R(g, 40, 70, 176, 6, "#2fb6d0"); T(g, "5 EXTENSÕES GRÁTIS", 128, 104, 20 * (.7 + .3 * k), "#ffc93c"); },
      n5: (g, C, k) => { jan(g, "Return YouTube Dislike", C.destaque, "#10181d"); R(g, 30, 40, 196, 62, "#1c2a32", 6); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(46, 58); g.lineTo(70, 58); g.lineTo(58, 86); g.closePath(); g.fill();
        const n = Math.round(1200 * cl(k * 1.4)); T(g, "≈ " + n.toLocaleString("pt-BR"), 150, 66, 26, "#ffc93c"); T(g, "ESTIMATIVA DE QUEM NÃO CURTIU", 128, 94, 10, "#9fb3bd"); barra(g, 40, 120, 176, 8, .78 * cl(k * 1.4), C.destaque, "#2c3b44"); },
      n4: (g, C, k) => { jan(g, "SponsorBlock", C.destaque, "#10181d"); R(g, 30, 36, 196, 62, "#1c2a32", 6); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(118, 54); g.lineTo(118, 80); g.lineTo(140, 67); g.closePath(); g.fill();
        R(g, 30, 110, 196, 8, "#3a4a54", 4); R(g, 100, 110, 52, 8, "#ffc93c", 4); const p = 30 + 196 * cl(k * 1.15); R(g, 30, 110, Math.max(0, Math.min(p, 196)), 8, "#2fb6d0", 4); g.fillStyle = "#fff"; g.beginPath(); g.arc(p, 114, 6, 0, 7); g.fill();
        T(g, "PATROCÍNIO", 126, 130, 10, "#ffc93c"); if (k > .5) { R(g, 150, 40, 70, 18, "#ffc93c", 9); T(g, "PULOU ▶▶", 185, 49, 10, "#0c1a20"); } },
      n3: (g, C, k) => { jan(g, "Bitwarden", C.destaque, "#e9f1f4"); ["e-mail", "banco", "streaming"].forEach((s, i) => { R(g, 28, 40 + i * 30, 200, 24, "#fff", 5); T(g, s, 38, 52 + i * 30, 12, "#0c1a20", "left"); T(g, "••••••••", 218, 52 + i * 30, 12, cl(k * 3 - i) > .5 ? C.destaque : "#9aa3b2", "right"); }); T(g, "COFRE DE SENHAS", 128, 136, 11, "#4a5c66"); },
      n2: (g, C, k) => { jan(g, "Dark Reader", C.destaque, "#f4f6f8"); const u = cl(k * 1.4); R(g, 14, 30, 228 * u, 120, "#161d22"); for (let i = 0; i < 5; i++) { const w = 150 - (i % 3) * 30, y = 44 + i * 18; R(g, 28, y, w, 9, u * 228 > 28 + w / 2 ? "#4b5a64" : "#cfd6dd", 4); }
        R(g, 28, 128, 60, 14, u > .5 ? "#2fb6d0" : "#b8c2cb", 7); T(g, u > .5 ? "MODO ESCURO" : "CLARO", 180, 135, 10, u > .5 ? "#ffc93c" : "#4a5c66"); },
      n1: (g, C, k) => { jan(g, "uBlock Origin", C.destaque, "#e9f1f4"); R(g, 28, 40, 130, 8, "#9fb0bb", 4); R(g, 28, 54, 100, 8, "#9fb0bb", 4); R(g, 28, 68, 120, 8, "#9fb0bb", 4);
        [[170, 40, 56, 42], [28, 92, 90, 34], [130, 92, 96, 34]].forEach(([x, y, w, h], i) => { const v = cl(k * 3 - i); R(g, x, y, w, h, "#f59e0b", 4); T(g, "ANÚNCIO", x + w / 2, y + h / 2, 11, "#fff"); if (v > 0) { g.globalAlpha = v; R(g, x - 2, y - 2, w + 4, h + 4, "#e9f1f4", 4); g.globalAlpha = 1; } });
        R(g, 168, 18, 60, 8, "rgba(0,0,0,0)"); T(g, "BLOQUEADOS " + Math.round(27 * cl(k * 1.3)), 128, 138, 12, "#0c1a20"); },
    },
    acessorio: () => { const B = new THREE.Group(); B.position.set(0, 1.42, 0); MAS.corpo.add(B); const l = M("#2fb6d0", { roughness: .95 }); const c = mesh(new THREE.SphereGeometry(.62, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), l, B, 0, -.04, 0); c.scale.set(1.2, .55, 1);
      box(1.56, .1, 1.06, M("#0e7490", { roughness: .95 }), B, 0, -.06, 0); mesh(new THREE.SphereGeometry(.12, 12, 10), M("#ffffff", { roughness: .95 }), B, 0, .3, 0); },
  });
}
