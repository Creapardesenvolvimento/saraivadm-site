// Folders e tabelas de preço em PDF. Os arquivos ainda estão no WordPress atual.
// TODO: antes de desligar o WordPress, copiar (e comprimir) os PDFs para public/downloads/ e trocar os links.
import { paginaVisivel } from './site';
import novaPergoladoMadeira from '../assets/img/catalogos/catalogo-pergolado-de-madeira.jpg';
import novaPergoladoMetalico from '../assets/img/catalogos/catalogo-pergolado-metalico.jpg';
import novaMlc from '../assets/img/catalogos/catalogo-mlc.jpg';
import novaPergoconfort from '../assets/img/catalogos/catalogo-pergoconfort.jpg';
import novaPalha from '../assets/img/catalogos/catalogo-forro-de-palha.jpg';
import novaBambu from '../assets/img/catalogos/catalogo-forro-de-bambu.jpg';
import novaPisos from '../assets/img/catalogos/catalogo-pisos-de-madeira.jpg';
import novaDeck from '../assets/img/catalogos/catalogo-deck-de-madeira.jpg';
import novaPainel from '../assets/img/catalogos/catalogo-painel-ripado.jpg';
import capaInstitucional from '../assets/img/institucional/cat-institucional.jpg';
import novaLambril from '../assets/img/catalogos/catalogo-forro-de-lambril.jpg';
import capaForroMadeira from '../assets/img/institucional/cat-forro-de-madeira.jpg';
import novaCobertura from '../assets/img/catalogos/catalogo-sistema-de-cobertura.jpg';
import capaPergoconfortMax from '../assets/img/institucional/cat-pergoconfort-max.png';
import tabBambu from '../assets/img/institucional/tab-bambu.jpg';
import tabPalhaNatural from '../assets/img/institucional/tab-palha-natural.jpg';
import tabPergoconfort from '../assets/img/institucional/tab-pergoconfort.jpg';
import tabPalhaSintetica from '../assets/img/institucional/tab-palha-sintetica.jpg';

const U = 'https://saraivadm.com.br/wp-content/uploads/';

export interface Catalogo {
  titulo: string;
  capa: ImageMetadata;
  pdf: string;
  produto?: string;
}

// Catálogos 2026 (enviados pelo cliente em 08/12/2026), servidos pelo próprio site em public/catalogos/
const C = '/catalogos/';
const todosFolders: Catalogo[] = [
  { titulo: 'Institucional', capa: capaInstitucional, pdf: U + '2025/03/FOLDER-INSTITUCIONAL-2025.pdf', produto: '/institucional/' },
  { titulo: 'Pergolado de madeira', capa: novaPergoladoMadeira, pdf: C + 'catalogo-pergolado-de-madeira.pdf', produto: '/pergolado-de-madeira/' },
  { titulo: 'Pergolado metálico', capa: novaPergoladoMetalico, pdf: C + 'catalogo-pergolado-metalico.pdf', produto: '/pergolado-metalico/' },
  { titulo: 'Pergolado em MLC', capa: novaMlc, pdf: C + 'catalogo-mlc.pdf', produto: '/mlc/' },
  { titulo: 'Sistema de cobertura', capa: novaCobertura, pdf: C + 'catalogo-sistema-de-cobertura.pdf', produto: '/cobertura-para-pergolado/' },
  { titulo: 'PergoConfort', capa: novaPergoconfort, pdf: C + 'catalogo-pergoconfort.pdf', produto: '/pergoconfort/' },
  { titulo: 'PergoConfort Max', capa: capaPergoconfortMax, pdf: U + '2026/07/PERGOCONFORT-MAX-2026_compressed.pdf', produto: '/pergoconfort-max/' },
  { titulo: 'Forro de palha', capa: novaPalha, pdf: C + 'catalogo-forro-de-palha.pdf', produto: '/forro-de-palha/' },
  { titulo: 'Forro de bambu', capa: novaBambu, pdf: C + 'catalogo-forro-de-bambu.pdf', produto: '/forro-em-esteiras-de-bambu/' },
  { titulo: 'Forro de madeira', capa: capaForroMadeira, pdf: U + '2025/03/FOLDER-FORRO-DE-MADEIRA-2025.pdf', produto: '/forro-de-madeira/' },
  { titulo: 'Forro de madeira lambril', capa: novaLambril, pdf: C + 'catalogo-forro-de-lambril.pdf', produto: '/forro-de-lambril/' },
  { titulo: 'Pisos de madeira', capa: novaPisos, pdf: C + 'catalogo-pisos-de-madeira.pdf', produto: '/pisos-de-madeira/' },
  { titulo: 'Deck de madeira', capa: novaDeck, pdf: C + 'catalogo-deck-de-madeira.pdf', produto: '/deck-de-madeira/' },
  { titulo: 'Painel ripado', capa: novaPainel, pdf: C + 'catalogo-painel-ripado.pdf', produto: '/painel-ripado/' },
];
// folders de páginas ocultas (ex.: Forro de madeira) não aparecem
export const folders = todosFolders.filter((c) => !c.produto || paginaVisivel(c.produto));

export const tabelas: Catalogo[] = [
  { titulo: 'Tabela de preços: PergoConfort', capa: tabPergoconfort, pdf: U + '2026/08/TABELA-DE-PRECOS-PERGOCONFORT-1-ATUALIZADA.pdf', produto: '/pergoconfort/' },
  { titulo: 'Tabela de preços: forro de bambu', capa: tabBambu, pdf: U + '2026/08/TABELA-DE-PRECOS-BAMBU-2-ATUALIZADA.pdf', produto: '/forro-em-esteiras-de-bambu/' },
  { titulo: 'Tabela de preços: palha natural', capa: tabPalhaNatural, pdf: U + '2025/03/TABELA-DE-PRECOS-PALHA-NATURAL-1-1.pdf', produto: '/forro-de-palha/' },
  { titulo: 'Tabela de preços: palha sintética', capa: tabPalhaSintetica, pdf: U + '2025/03/TABELA-DE-PRECOS-PALHA-SINTETICO-1.pdf', produto: '/forro-de-palha/' },
];
