export const SITE = 'https://tarjetadepuntos.com';
export const DOMINIO = 'tarjetadepuntos.com';
export const NOMBRE = 'El Canje';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia | recomienda. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia' | 'recomienda', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=tarjetadepuntos.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/cuanto-vale-un-punto/', label: 'Calculadora' },
  { href: '/como-canjear-puntos/', label: 'Canjear' },
  { href: '/cuando-vencen-los-puntos/', label: 'Vencimiento' },
  { href: '/programas-de-puntos-para-negocios-pequenos/', label: 'Negocios' },
];

export const PAGINAS = [
  { href: '/cuanto-vale-un-punto/', t: 'Cuánto vale un punto', d: 'La calculadora: escribe tus puntos y la equivalencia de tu tienda.', n: '000128' },
  { href: '/como-canjear-puntos/', t: 'Cómo canjear puntos', d: 'Los pasos, lo que conviene revisar antes y los errores que te hacen perderlos.', n: '000129' },
  { href: '/como-funcionan-los-puntos/', t: 'Cómo funcionan los puntos', d: 'Cómo se ganan, cuánto valen y por qué no todos los puntos son iguales.', n: '000130' },
  { href: '/cuando-vencen-los-puntos/', t: 'Cuándo vencen los puntos', d: 'Dónde buscar la fecha y qué hacer para no perder ni uno.', n: '000131' },
  { href: '/programas-de-puntos-para-negocios-pequenos/', t: 'Programas de puntos para negocios pequeños', d: 'Si tienes una tienda: qué conviene más y cómo armarlo.', n: '000132' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hola@${DOMINIO}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
