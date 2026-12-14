// Texto justificado: a última linha de um parágrafo justificado fica alinhada à esquerda (regra de tipografia).
// Em parágrafos curtos (uma linha) isso parece "não justificado". Aqui, quando a última linha já ocupa quase toda
// a largura, ela também vai até a margem direita; linhas curtas continuam normais, para não abrir buracos.
const QUASE_CHEIA = 0.8;

function ultimaLinha(p: HTMLElement): number {
  const r = document.createRange();
  r.selectNodeContents(p);
  const linhas = Array.from(r.getClientRects()).filter((x) => x.width > 0);
  if (!linhas.length) return 0;
  const fundo = Math.max(...linhas.map((x) => x.bottom));
  const ultimas = linhas.filter((x) => Math.abs(x.bottom - fundo) < 4);
  return Math.max(...ultimas.map((x) => x.right)) - Math.min(...ultimas.map((x) => x.left));
}

function ajustar() {
  document.querySelectorAll<HTMLElement>('main p, main li').forEach((p) => {
    p.classList.remove('just-cheia');
    // cartões (li com título, foto ou blocos dentro) não são parágrafo: esticaria os títulos
    if (p.querySelector('h2, h3, h4, p, div, ul, ol, img, picture, svg')) return;
    if (getComputedStyle(p).textAlign !== 'justify') return;
    const largura = p.clientWidth;
    if (largura && ultimaLinha(p) >= largura * QUASE_CHEIA) p.classList.add('just-cheia');
  });
}

export function justifica() {
  ajustar();
  document.fonts?.ready.then(ajustar);
  let largura = window.innerWidth;
  let espera = 0;
  window.addEventListener('resize', () => {
    if (window.innerWidth === largura) return;
    largura = window.innerWidth;
    clearTimeout(espera);
    espera = window.setTimeout(ajustar, 200);
  });
}
