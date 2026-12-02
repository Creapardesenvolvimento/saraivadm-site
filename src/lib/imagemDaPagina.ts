// Devolve a foto de capa de uma página do site a partir do endereço (ex.: '/forro-de-palha/').
// Usado no mega menu. Páginas geradas usam a capa do JSON; as feitas à mão estão listadas abaixo.
import pergoladoMadeira from '../assets/img/pergolado-de-madeira/hero.jpg';
import pergoladoMetalico from '../assets/img/pergolado-metalico/hero.jpg';

import menuMadeira from '../assets/img/pergolado-de-madeira/modelo-caixa-2.avif';
import menuMetalico from '../assets/img/pergolado-metalico/projeto-7.jpg';
import menuPergoconfort from '../assets/img/paginas/pergoconfort/017-foto-1-corte-telha-11zon-300x175-1.webp';
import menuPergoconfortMax from '../assets/img/paginas/pergoconfort-max/002-composicao-telha-pergoconfort-max.jpg';
import menuBambu from '../assets/img/paginas/forro-em-esteiras-de-bambu/014-dsc02852-aprimorado-nr-scaled-1.avif';
import menuRipado from '../assets/img/paginas/forro-ripado/007-alta-17-1.jpg';
import menuLambril from '../assets/img/paginas/forro-de-lambril/005-alta-31.jpg';

// Fotos do menu com o produto em destaque (pedido do marketing, 28/11/2026): madeira que se vê que é madeira,
// metálico pintado de preto, a telha nas PergoConfort e o forro de perto. As demais usam a capa da página.
const doMenu: Record<string, ImageMetadata> = {
  '/pergolado-de-madeira/': menuMadeira,
  '/pergolado-metalico/': menuMetalico,
  '/pergoconfort/': menuPergoconfort,
  '/pergoconfort-max/': menuPergoconfortMax,
  '/forro-em-esteiras-de-bambu/': menuBambu,
  '/forro-ripado/': menuRipado,
  '/forro-de-lambril/': menuLambril,
};

export function fotoDoMenu(href: string): ImageMetadata | undefined {
  return doMenu[href] ?? imagemDaPagina(href);
}

const fixas: Record<string, ImageMetadata> = {
  '/pergolado-de-madeira/': pergoladoMadeira,
  '/pergolado-metalico/': pergoladoMetalico,
};

const paginas = import.meta.glob<{ default: { slug: string; hero: { imagem?: string | null } } }>('../data/paginas/*.json', {
  eager: true,
});
const imagens = import.meta.glob<{ default: ImageMetadata }>('../assets/img/paginas/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

export function imagemDaPagina(href: string): ImageMetadata | undefined {
  if (fixas[href]) return fixas[href];
  const slug = href.replace(/\//g, '');
  const pg = Object.values(paginas).find((m) => m.default.slug === slug)?.default;
  const daPasta = Object.entries(imagens).filter(([k]) => k.includes(`/paginas/${slug}/`) && !k.includes('/yt-'));
  const arquivo = pg?.hero.imagem;
  // capa da página; se não houver, a primeira foto da página
  return (arquivo && daPasta.find(([k]) => k.endsWith('/' + arquivo))?.[1].default) || daPasta.sort(([a], [b]) => a.localeCompare(b))[0]?.[1].default;
}
