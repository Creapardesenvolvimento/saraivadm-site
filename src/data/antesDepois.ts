// Antes e depois: cada projeto tem duas fotos quadradas do mesmo ambiente, em src/assets/img/antes-depois/
// aNN.webp (antes) e dNN.webp (depois), com o mesmo número. Para incluir um novo: coloque as duas fotos e uma linha aqui.
// Ordem da página = ordem desta lista. Só os projetos atualizados (cliente, 15/12/2026).
export interface ItemAntesDepois {
  n: number;
  categoria: string;
  titulo: string;
  detalhe?: string;
}

export const antesDepois: ItemAntesDepois[] = [
  { n: 26, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Riviera de São Lourenço" },
  { n: 27, categoria: "Deck", titulo: "Deck de madeira", detalhe: "Campinas" },
  { n: 28, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itu" },
  { n: 29, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "São Caetano do Sul" },
  { n: 30, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Bragança Paulista" },
  { n: 31, categoria: "Forro de palha", titulo: "Forração de palha natural", detalhe: "Itupeva" },
  { n: 32, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "São Paulo" },
  { n: 33, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Carapicuíba" },
  { n: 34, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Campinas" },
  { n: 35, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Atibaia" },
];
