// Reel 📜 contagem "Depois do Deep Blue, uma IA aprendeu xadrez sozinha" (AlphaZero x Stockfish; 5 fatos do artigo da DeepMind, sem estrelas; molde campeão clean, 06/12).
// Identidade: salão de museu com tabuleiro; a tela mostra cada fato em janela genérica (sem logo); rótulo curto tirado da fala no lugar do contador.
// Índigo + dourado sobre grafite. Mascote de boné e gravata; ação: mover as peças.
import make from "./_clean.js";
import { T, R, jan, cl, barra } from "./_t.js";
const ROT = { "Sem aula": ["SÓ AS REGRAS", "nenhuma abertura ensinada"], "Contra si mesma": ["MILHÕES DE PARTIDAS", "treino contra ela mesma"], "Poucas horas": ["POUCAS HORAS", "já superava o Stockfish"], "Cem partidas": ["28 V · 72 E · 0 D", "contra o Stockfish"], "Estilo alienígena": ["OUTRO PLANETA", "palavra de um grande mestre"] };
export default function (K) {
  const { THREE, S, box, mesh, M, MAS, eo, lin, back } = K;
  const base = make(K, {
    cores: { fundo: "#0e1220", parede: "#262a40", piso: "#353a55", destaque: "#818cf8", escuro: "#10142a", ouro: "#ffc93c", selo: "5 FATOS" },
    cenario: () => { const g = new THREE.Group(); g.position.set(-2.6, .9, -1.7); S.add(g); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) box(.12, .03, .12, M((i + j) % 2 ? "#e8e6f2" : "#3a3f6a"), g, -.18 + i * .12, .02, -.18 + j * .12); mesh(new THREE.CylinderGeometry(.04, .06, .2, 10), M("#f1f0f8"), g, -.06, .14, -.06); mesh(new THREE.SphereGeometry(.05, 10, 8), M("#f1f0f8"), g, -.06, .27, -.06); },
    telas: {
      gancho: (g, C, k) => { T(g, "DEPOIS DO DEEP BLUE", 128, 44, 19, "#fff"); R(g, 40, 62, 176, 6, "#818cf8"); T(g, "UMA IA APRENDEU", 128, 94, 19, "#ffc93c"); T(g, "XADREZ SOZINHA", 128, 124, 19 * (.8 + .2 * k), "#ffc93c"); },
      n5: (g, C, k) => { jan(g, "Sem aula", C.destaque); R(g, 52, 40, 152, 96, "#fff", 4); const q = 19; for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) R(g, 52 + i * q, 40 + j * q, q, q, "#3a3f6a"); T(g, "SÓ AS REGRAS", 128, 148 - 4, 11, "#1b1f27"); },
      n4: (g, C, k) => { jan(g, "Contra si mesma", C.destaque); for (let i = 0; i < 8; i++) { const v = cl(k * 9 - i); g.globalAlpha = v; R(g, 24 + (i % 4) * 54, 38 + Math.floor(i / 4) * 40, 48, 32, i % 2 ? "#818cf8" : "#ffc93c", 5); g.globalAlpha = 1; } T(g, "MILHÕES DE PARTIDAS", 128, 136, 11, "#1b1f27"); },
      n3: (g, C, k) => { jan(g, "Poucas horas", C.destaque); g.strokeStyle = "#1b1f27"; g.lineWidth = 3; g.beginPath(); g.arc(128, 82, 36, 0, 7); g.stroke(); g.save(); g.translate(128, 82); g.rotate(k * 9); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -28); g.stroke(); g.restore(); barra(g, 50, 132, 156, 8, k, C.destaque); },
      n2: (g, C, k) => { jan(g, "Cem partidas", C.destaque); [["28", "VITÓRIAS", "#34d399"], ["72", "EMPATES", "#9aa3b2"], ["0", "DERROTAS", "#ef4444"]].forEach(([n, s, c], i) => { const v = cl(k * 3 - i * .6); g.globalAlpha = v; R(g, 26 + i * 72, 44, 64, 78, "#fff", 6); T(g, n, 58 + i * 72, 76, 34, c); T(g, s, 58 + i * 72, 108, 9, "#5a6270"); g.globalAlpha = 1; }); },
      n1: (g, C, k) => { jan(g, "Estilo alienígena", C.destaque, "#d8d9ee"); g.fillStyle = "#818cf8"; g.beginPath(); g.arc(128, 70, 26 + 3 * Math.sin(k * 9), 0, 7); g.fill(); g.strokeStyle = "#1b1f27"; g.lineWidth = 3; g.beginPath(); g.ellipse(128, 70, 52, 12, -.3, 0, 7); g.stroke(); T(g, "OUTRO PLANETA", 128, 128, 14, "#1b1f27"); },
    },
    acessorio: () => { const B = new THREE.Group(); B.position.set(0, 1.5, 0); MAS.corpo.add(B); mesh(new THREE.SphereGeometry(.4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M("#6366f1"), B, 0, 0, 0).scale.set(1.1, .8, 1); box(.5, .04, .3, M("#4f46e5"), B, 0, .01, .42);
      box(.1, .3, .05, M("#ef4444"), MAS.corpo, 0, .5, .53); box(.12, .1, .06, M("#b91c1c"), MAS.corpo, 0, .66, .53); },
  });
  // sem estrelas: o contador vira um rótulo curto (tirado da fala); a lista final não leva "★"
  const ui0 = base.ui, DEST = "#818cf8", ESC = "#10142a", OURO = "#ffc93c", FUNDO = "#0e1220";
  base.ui = Cx => { const U = ui0(Cx), X = Cx.X, { SEGR, ITENS, CHAVE } = Cx;
    const txt = (t, x, y, f, cor, al = "center") => { X.font = `400 ${f}px AB`; X.textAlign = al; X.textBaseline = "middle"; X.fillStyle = cor; X.fillText(t, x, y); };
    const cabe = (f, t, mx) => { while (f > 20) { X.font = `400 ${f}px AB`; if (X.measureText(t).width <= mx) break; f -= 2; } return f; };
    U.cab2 = (s, lt) => { const y = 690, k = eo(lin(lt, .1, .4)), r = ROT[s.item] || [s.item.toUpperCase(), ""]; X.save(); X.globalAlpha = k;
      X.fillStyle = DEST; X.beginPath(); X.roundRect(70, y - 52, 104, 104, 22); X.fill(); txt("#" + s.tag.replace(/\D/g, ""), 122, y + 2, 48, ESC);
      X.translate(0, 18 * (1 - k)); txt(s.item, 200, y, cabe(78, s.item, 560), "#ffffff", "left");
      X.fillStyle = "#ffffff"; X.beginPath(); X.roundRect(70, 760, 560, 120, 22); X.fill(); txt(r[0], 350, 806, cabe(54, r[0], 520), ESC); txt(r[1], 350, 852, cabe(24, r[1], 520), "#7a7f8c"); X.restore(); };
    U.fechamento = lt => { X.fillStyle = "rgba(14,18,32,.82)"; X.fillRect(0, 640, 1080, 860);
      ITENS.slice().reverse().slice(0, 5).forEach((s, i) => { const k = eo(lin(lt, .1 + i * .1, .45 + i * .1)), y = 760 + i * 104; X.save(); X.globalAlpha = k; X.translate(40 * (1 - k), 0);
        X.fillStyle = i === 0 ? OURO : "#ffffff"; X.beginPath(); X.roundRect(90, y - 42, 830, 84, 20); X.fill(); txt((i + 1) + "º", 140, y + 2, 40, i === 0 ? ESC : DEST); txt(s.item, 200, y + 2, cabe(44, s.item, 600), ESC, "left"); X.restore(); });
      const p = back(lin(lt, .7, 1.1)) * (1 + Math.sin(lt * 6) * .02); X.save(); X.translate(505, 1340); X.scale(p, p); X.fillStyle = DEST; X.beginPath(); X.roundRect(-290, -58, 580, 116, 58); X.fill(); txt("Comenta " + CHAVE, 0, 3, cabe(66, "Comenta " + CHAVE, 520), ESC); X.restore(); };
    return U; };
  return base;
}
