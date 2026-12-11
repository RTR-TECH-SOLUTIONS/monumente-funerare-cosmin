import type { ImageMetadata } from 'astro';
import hero from '../assets/client/hero-granit-aripi.jpg';
import cruceIngeriMarmura from '../assets/client/cruce-ingeri-marmura.jpg';
import monumentGranitGri from '../assets/client/monument-granit-gri.jpg';
import placareDublaGranit from '../assets/client/placare-dubla-granit.jpg';
import ingerInimaMarmura from '../assets/client/inger-inima-marmura.jpg';
import cruceSculptataDubla from '../assets/client/cruce-sculptata-dubla-marmura.jpg';
import aripiNegreGranit from '../assets/client/aripi-negre-granit.jpg';
import ingeriGravati from '../assets/client/ingeri-gravati-granit-negru.jpg';
import cruceInimaGranitNegru from '../assets/client/cruce-inima-granit-negru.jpg';
import cruceSculptataMarmura from '../assets/client/cruce-sculptata-marmura.jpg';
import cruceClasicaGranit from '../assets/client/cruce-clasica-granit.jpg';
import dubluGranitGri from '../assets/client/dublu-granit-gri.jpg';
import cruceIngerInima from '../assets/client/cruce-inger-inima-marmura.jpg';
import granitAmenajare from '../assets/client/granit-amenajare.jpg';
import transportMontaj from '../assets/client/transport-montaj.jpg';
import placareDublaNegru from '../assets/client/placare-dubla-granit-negru.jpg';
import logo from '../assets/client/logo-cosmin.png';

// BASE_URL este "/" pe un domeniu propriu și "/nume-repo/" pe GitHub Pages.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (cale: string) => `${base}${cale}`;

// Tot conținutul editabil stă aici. Ce e provizoriu e listat în README-DEMO.md.
export const site = {
  name: 'Monumente funerare Cosmin',
  owner: 'Cosmin Marcu',
  motto: 'Respect și calitate în memoria celor dragi',
  footerMotto: 'Alegeți calitatea și experiența.',
  town: 'Curtici',
  area: 'Curtici și împrejurimi',
  county: 'jud. Arad',
  // Telefonul de pe pagina de Facebook și de pe bannerele lui.
  phone: '0766 712 973',
  phoneHref: 'tel:+40766712973',
  // Numărul de pe care ne-a scris pe WhatsApp. TODO(real): confirmăm cu clientul pe care îl vrea pe site.
  whatsapp: '40761652347',
  facebook: 'https://www.facebook.com/profile.php?id=61596417804374',
  maps: 'https://www.google.com/maps/search/?api=1&query=Curtici%2C+jud.+Arad',
  logo,
};

export const waLink = (text = 'Bună ziua, aș dori informații despre un monument funerar. ') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export type Photo = { img: ImageMetadata; alt: string };

export const heroPhoto: Photo = {
  img: hero,
  alt: 'Monument din granit gri cu două aripi din granit negru, montat pe o placare dublă',
};

export const stripPhotos: Photo[] = [
  { img: cruceIngerInima, alt: 'Cruce din marmură albă cu înger și inimă, în atelier' },
  { img: ingerInimaMarmura, alt: 'Monument din marmură albă cu înger și inimă' },
];

export const services = [
  {
    title: 'Cruci din marmură',
    text: 'Cruci albe sculptate, cu înger, inimă sau motiv floral. Le lucrăm după modelul ales din atelier sau după o fotografie adusă de dumneavoastră.',
    cta: 'Vedeți modelele',
    href: '#modele',
    photo: { img: cruceIngeriMarmura, alt: 'Cruce din marmură albă cu doi îngeri sculptați' },
  },
  {
    title: 'Monumente din granit',
    text: 'Granit gri sau negru, lustruit, cu inscripția gravată în piatră. Alegem împreună forma, dimensiunile și textul.',
    cta: 'Vedeți lucrările',
    href: '#lucrari',
    photo: { img: monumentGranitGri, alt: 'Monument din granit gri montat pe o placare din granit, în cimitir' },
  },
  {
    title: 'Placări complete de morminte',
    text: 'Bordura, capacul și monumentul, montate pe fundație turnată. Lucrăm pentru un loc sau pentru mai multe locuri alăturate.',
    cta: 'Cereți o ofertă',
    href: 'wa',
    photo: { img: placareDublaGranit, alt: 'Placare dublă din granit gri, cu borduri pentru două locuri' },
  },
];

// TODO(real): denumirile, dimensiunile și prețurile vin de la client. Acum sunt descrieri după poze.
export const models = [
  { name: 'Înger cu inimă', stone: 'Marmură albă', img: ingerInimaMarmura },
  { name: 'Cruce cu îngeri', stone: 'Marmură albă', img: cruceIngeriMarmura },
  { name: 'Aripi cu cruci', stone: 'Granit gri și negru', img: aripiNegreGranit },
  { name: 'Îngeri gravați', stone: 'Granit negru', img: ingeriGravati },
  { name: 'Cruce cu înger și inimă', stone: 'Marmură albă', img: cruceIngerInima },
  { name: 'Cruce cu inimă gravată', stone: 'Granit negru', img: cruceInimaGranitNegru },
  { name: 'Cruce sculptată, placare albă', stone: 'Marmură albă', img: cruceSculptataMarmura },
  { name: 'Monument dublu sculptat', stone: 'Marmură albă', img: cruceSculptataDubla },
  { name: 'Cruce clasică', stone: 'Granit gri', img: cruceClasicaGranit },
  { name: 'Monument dublu', stone: 'Granit gri', img: dubluGranitGri },
];

export const plates: (Photo & { caption: string })[] = [
  { img: placareDublaNegru, alt: 'Placare dublă din granit negru, cu cruce', caption: 'Placare dublă din granit negru' },
  { img: granitAmenajare, alt: 'Monument din granit gri cu bordură și arbuști plantați', caption: 'Granit gri cu amenajare verde' },
];

export const shopPhoto: Photo = {
  img: transportMontaj,
  alt: 'Mașina atelierului lângă un monument montat în cimitir',
};

export const nav = [
  { label: 'Modele', href: '#modele', sub: [
    { label: 'Cruci din marmură', href: '#modele' },
    { label: 'Monumente din granit', href: '#modele' },
  ] },
  { label: 'Servicii', href: '#servicii', sub: [
    { label: 'Cruci din marmură', href: '#servicii' },
    { label: 'Monumente din granit', href: '#servicii' },
    { label: 'Placări de morminte', href: '#servicii' },
  ] },
  { label: 'Lucrări', href: '#lucrari' },
  { label: 'Despre noi', href: '#despre' },
  { label: 'Bine de știut', href: '#bine-de-stiut' },
  { label: 'Contact', href: '#contact' },
];
