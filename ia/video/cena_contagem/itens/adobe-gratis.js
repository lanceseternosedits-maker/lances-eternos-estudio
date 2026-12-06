// Reel 🆕 contagem "O que a Adobe não queria: 5 programas grátis" (Krita, darktable, Shotcut, Audacity, Penpot; molde campeão clean, 06/12).
// Identidade: pêssego + dourado sobre grafite quente; telas genéricas (sem logo da Adobe nem dos programas). Mascote de boina verde-musgo com pincel.
import make from "./_clean.js";
import { T, R, jan, cl, barra, onda } from "./_t.js";
export default function (K) {
  const { THREE, S, box, mesh, M, MAS } = K;
  return make(K, {
    cores: { fundo: "#17110f", parede: "#3a2b27", piso: "#4a3832", destaque: "#ff9a7a", escuro: "#1f1411", ouro: "#ffc93c", selo: "ALTERNATIVAS" },
    cenario: () => { const g = new THREE.Group(); g.position.set(-2.6, .9, -1.7); S.add(g); mesh(new THREE.CylinderGeometry(.18, .18, .3, 16), M("#cfc8c2"), g, 0, .15, 0); for (const [x, c] of [[-.06, "#ff9a7a"], [0, "#ffc93c"], [.06, "#60a5fa"]]) box(.025, .3, .025, M(c), g, x, .42, 0); },
    telas: {
      gancho: (g, C, k) => { T(g, "PROGRAMAS PAGOS", 128, 46, 24, "#fff"); R(g, 40, 70, 176, 6, "#ff9a7a"); T(g, "5 ALTERNATIVAS GRÁTIS", 128, 104, 19 * (.7 + .3 * k), "#ffc93c"); },
      n5: (g, C, k) => { jan(g, "Krita", C.destaque, "#f4eee9"); R(g, 24, 38, 208, 104, "#fffdfb", 4); g.strokeStyle = "#ff7a59"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); for (let i = 0; i <= 40 * cl(k * 1.2); i++) { const x = 36 + i * 4.6, y = 92 - Math.sin(i * .28) * 30; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.strokeStyle = "#60a5fa"; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 40 * cl(k * 1.2 - .2); i++) { const x = 36 + i * 4.6, y = 110 - Math.cos(i * .3) * 14; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); },
      n4: (g, C, k) => { jan(g, "darktable", C.destaque, "#2a2320"); const u = cl(k * 1.3); const gr = g.createLinearGradient(0, 40, 0, 120); gr.addColorStop(0, `rgb(${60 + u * 150},${80 + u * 110},${120 + u * 100})`); gr.addColorStop(1, `rgb(${30 + u * 150},${25 + u * 90},${20 + u * 40})`); g.fillStyle = gr; g.fillRect(28, 38, 130, 90);
        for (let i = 0; i < 14; i++) R(g, 170 + i * 5, 110 - (Math.sin(i * .7) + 1.2) * 22 * (.5 + u * .5), 4, (Math.sin(i * .7) + 1.2) * 22 * (.5 + u * .5), "#ff9a7a"); T(g, "RAW → FOTO", 128, 140, 10, "#ffc93c"); },
      n3: (g, C, k) => { jan(g, "Shotcut", C.destaque, "#2a2320"); R(g, 24, 38, 208, 50, "#0e0a09", 4); T(g, "▶", 128, 63, 24, "#ffc93c"); R(g, 24, 96, 208, 40, "#1a1412"); [[28, 70, "#ff9a7a"], [102, 48, "#60a5fa"], [154, 70, "#ffc93c"]].forEach(([x, w, c], i) => { const v = cl(k * 3 - i * .7); R(g, x, 102, w * v, 14, c, 3); }); R(g, 28, 120, 120 * cl(k * 1.3), 10, "#6ee7b7", 3); const p = 28 + 200 * cl(k * 1.1); R(g, p, 94, 2, 44, "#fff"); },
      n2: (g, C, k) => { jan(g, "Audacity", C.destaque, "#1a1c24"); onda(g, 26, 86, 204, 70, cl(k * 1.2), "#ff9a7a", 40); R(g, 26, 86, 204, 1, "#4a4f5c"); R(g, 26 + 204 * cl(k * 1.1), 40, 2, 92, "#ffc93c"); T(g, "PODCAST • VOZ", 128, 138, 10, "#ffc93c"); },
      n1: (g, C, k) => { jan(g, "Penpot", C.destaque, "#eef0f5"); [[26, 40, 60, 100, "#ffc93c"], [96, 40, 60, 46, "#ff9a7a"], [96, 94, 60, 46, "#60a5fa"], [166, 40, 60, 100, "#6ee7b7"]].forEach(([x, y, w, h, c], i) => { const v = cl(k * 4 - i * .8); if (v <= 0) return; g.globalAlpha = v; R(g, x, y, w, h, c, 5); R(g, x + 8, y + 8, w - 16, 8, "rgba(255,255,255,.7)", 4); g.globalAlpha = 1; });
        const cx = 40 + 150 * cl(k * 1.2); g.fillStyle = "#1f1411"; g.beginPath(); g.moveTo(cx, 96); g.lineTo(cx + 12, 112); g.lineTo(cx + 5, 112); g.lineTo(cx, 120); g.closePath(); g.fill(); T(g, "DESIGN NO NAVEGADOR", 128, 148, 10, "#5a5f6c"); },
    },
    acessorio: () => { const B = new THREE.Group(); B.position.set(.1, 1.46, 0); B.rotation.z = -.12; MAS.corpo.add(B); const b = mesh(new THREE.SphereGeometry(.6, 22, 10), M("#4d6b4a", { roughness: .85 }), B, 0, 0, 0); b.scale.set(1.15, .38, 1); mesh(new THREE.CylinderGeometry(.04, .05, .12, 8), M("#33492f"), B, 0, .2, 0);
      const P = new THREE.Group(); P.position.set(.88, .45, .3); P.rotation.z = -.4; MAS.corpo.add(P); box(.05, .6, .05, M("#e9d8a6"), P, 0, 0, 0); box(.07, .16, .07, M("#ff9a7a"), P, 0, .36, 0); },
  });
}
