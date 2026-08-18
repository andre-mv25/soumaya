const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const PARTIALS = path.join(ROOT, 'partials');

const PAGES = [
  {
    file: 'index.html',
    title: 'Museo Soumaya',
    desc: 'Museo Soumaya: espacio cultural en la Ciudad de México que resguarda más de 66,000 obras de arte, con entrada gratuita todos los días del año.',
    ogTitle: 'Museo Soumaya',
    ogDesc: 'Espacio cultural en la Ciudad de México con más de 66,000 obras de arte y entrada gratuita todos los días del año.',
    ogUrl: './index.html',
    base: '#'
  },
  {
    file: 'museo.html',
    title: 'Museo Soumaya — Información',
    desc: 'Historia, información práctica, datos curiosos y galería por niveles del Museo Soumaya en la Ciudad de México.',
    ogTitle: 'Museo Soumaya — Información',
    ogDesc: 'Explora la historia, información práctica, datos curiosos y la galería organizada por niveles del Museo Soumaya.',
    ogUrl: './museo.html',
    base: '#'
  },
  {
    file: 'tienda.html',
    title: 'Museo Soumaya — Tienda',
    desc: 'Tienda del Museo Soumaya: souvenirs, libros, reproducciones y artículos exclusivos inspirados en la colección.',
    ogTitle: 'Museo Soumaya — Tienda',
    ogDesc: 'Souvenirs, libros, reproducciones y artículos exclusivos inspirados en la colección del Museo Soumaya.',
    ogUrl: './tienda.html',
    base: 'museo.html#'
  },
  {
    file: 'cafeteria.html',
    title: 'Museo Soumaya — Cafetería',
    desc: 'Cafetería del Museo Soumaya en Plaza Carso: bebidas de especialidad, pastelería y un respiro entre obra y obra.',
    ogTitle: 'Museo Soumaya — Cafetería',
    ogDesc: 'Café de olla, capuchino, pan dulce y pastelería artesanal en la planta baja del Museo Soumaya en Plaza Carso.',
    ogUrl: './cafeteria.html',
    base: 'museo.html#'
  }
];

function readPartial(name) {
  return fs.readFileSync(path.join(PARTIALS, name + '.html'), 'utf8');
}

function loadPartials(src) {
  const seen = new Set();
  const expand = (body, file) => {
    return body.replace(/<!--\s*@include:([a-z]+)\s*-->/g, (m, name) => {
      if (seen.has(name)) {
        throw new Error('Include circular de @' + name + ' en ' + file);
      }
      seen.add(name);
      return expand(readPartial(name), name);
    });
  };
  return expand(src, 'plantilla');
}

function render(data) {
  const src = fs.readFileSync(path.join(SRC, data.file), 'utf8');
  const html = loadPartials(src);
  return html
    .replace(/\{\{TITLE\}\}/g, data.title)
    .replace(/\{\{DESC\}\}/g, data.desc)
    .replace(/\{\{OG_TITLE\}\}/g, data.ogTitle)
    .replace(/\{\{OG_DESC\}\}/g, data.ogDesc)
    .replace(/\{\{OG_URL\}\}/g, data.ogUrl)
    .replace(/\{\{BASE\}\}/g, data.base);
}

PAGES.forEach((data) => {
  const out = render(data);
  fs.writeFileSync(path.join(ROOT, data.file), out);
  console.log('Build: ' + data.file);
});

console.log('Build completado.');