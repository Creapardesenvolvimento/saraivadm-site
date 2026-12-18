// Antes e depois: cada projeto tem duas fotos quadradas do mesmo ambiente, em src/assets/img/antes-depois/
// aNN.webp (antes) e dNN.webp (depois), com o mesmo número. Para incluir um novo: coloque as duas fotos e uma linha aqui.
// Ordem da página = ordem desta lista, os mais novos primeiro: 36–70 ("Antes e depois novos 2", 18/12/2026), depois 26–35.
export interface ItemAntesDepois {
  n: number;
  categoria: string;
  titulo: string;
  detalhe?: string;
}

export const antesDepois: ItemAntesDepois[] = [
  { n: 36, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itupeva" },
  { n: 37, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Barueri" },
  { n: 38, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itapevi" },
  { n: 39, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itupeva" },
  { n: 40, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itupeva" },
  { n: 41, categoria: "Deck", titulo: "Deck de madeira", detalhe: "Campinas" },
  { n: 42, categoria: "Pergolado de madeira", titulo: "Pergolado mix", detalhe: "Itu" },
  { n: 43, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itu" },
  { n: 44, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itu" },
  { n: 45, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itu" },
  { n: 46, categoria: "Pergolado de madeira", titulo: "Pergolado e deck de madeira", detalhe: "Salto" },
  { n: 47, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Salto" },
  { n: 48, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itupeva" },
  { n: 49, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Itu" },
  { n: 50, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Piracicaba" },
  { n: 51, categoria: "Deck", titulo: "Deck de madeira", detalhe: "Itu" },
  { n: 52, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Itu" },
  { n: 53, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Santana de Parnaíba" },
  { n: 54, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Paulínia" },
  { n: 55, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Campinas" },
  { n: 56, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Campinas" },
  { n: 57, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Sorocaba" },
  { n: 58, categoria: "Pergolado de madeira", titulo: "Pergolado e deck de madeira", detalhe: "Campinas" },
  { n: 59, categoria: "Pergolado metálico", titulo: "Pergolado de ferro", detalhe: "São Paulo" },
  { n: 60, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Paraibuna" },
  { n: 61, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Valinhos" },
  { n: 62, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Valinhos" },
  { n: 63, categoria: "Pergolado de madeira", titulo: "Pergolados de madeira", detalhe: "Campinas" },
  { n: 64, categoria: "Pergolado de madeira", titulo: "Pergolado de madeira", detalhe: "Cotia" },
  { n: 65, categoria: "Deck", titulo: "Ponte e deck de madeira", detalhe: "Praia Grande" },
  { n: 66, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Indaiatuba" },
  { n: 67, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Campinas" },
  { n: 68, categoria: "Pergolado metálico", titulo: "Pergolado metálico e forro de madeira", detalhe: "São Paulo" },
  { n: 69, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Paranapanema" },
  { n: 70, categoria: "Pergolado metálico", titulo: "Pergolado metálico", detalhe: "Jaguariúna" },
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
