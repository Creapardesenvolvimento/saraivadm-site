// Antes e depois: cada projeto tem duas fotos quadradas do mesmo ambiente, em src/assets/img/antes-depois/
// aNN.webp (antes) e dNN.webp (depois), com o mesmo número. Para incluir um novo: coloque as duas fotos e uma linha aqui.
// Ordem da página = ordem desta lista (os 10 novos primeiro).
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
  { n: 0, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Piscina" },
  { n: 1, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Jundiaí" },
  { n: 2, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Limeira" },
  { n: 3, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Lazer" },
  { n: 4, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Deck de madeira" },
  { n: 5, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Itupeva" },
  { n: 6, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Reforma" },
  { n: 7, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Churrasqueira" },
  { n: 8, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Minimalista" },
  { n: 9, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Alameda" },
  { n: 10, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Boituva" },
  { n: 11, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Jardineira" },
  { n: 12, categoria: "Pergolado de madeira", titulo: "Pergolado", detalhe: "Varandaço" },
  { n: 13, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Corredor" },
  { n: 14, categoria: "Pergolado metálico", titulo: "Pergolado metálico piscina", detalhe: "Fachada" },
  { n: 15, categoria: "Pergolado de madeira", titulo: "Pergolado em madeira", detalhe: "Condomínio" },
  { n: 16, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Conforto" },
  { n: 17, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Mirante" },
  { n: 18, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Campinas" },
  { n: 19, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Elegante" },
  { n: 20, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Renovação" },
  { n: 21, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Cobertura" },
  { n: 22, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Marília" },
  { n: 23, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Piracicaba" },
  { n: 24, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Para fins estéticos" },
  { n: 25, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Para proteção de chuva" },
];
