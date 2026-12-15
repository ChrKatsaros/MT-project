import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/* =========================================
   ROUTES TO PRERENDER
========================================= */

const routes = [
  '/',
  '/about',
  '/experiences',
  '/protocol',
  '/gallery',
  '/guides',
  '/application',
  '/application-success',
  '/rates',
  '/underage',
  '/404',
];

/* =========================================
   PATHS
========================================= */

const projectRoot = process.cwd();

const distDir = path.resolve(projectRoot, 'dist');
const ssrDir = path.resolve(projectRoot, 'dist-ssr');

const templatePath = path.join(distDir, 'index.html');

/* =========================================
   FIND SSR ENTRY
========================================= */

async function findServerEntry() {
  const files = await fs.readdir(ssrDir);

  const entryFile = files.find(
    (file) => file.startsWith('entry-server') && file.endsWith('.js')
  );

  if (!entryFile) {
    throw new Error('Could not find the built SSR entry inside dist-ssr.');
  }

  return path.join(ssrDir, entryFile);
}

/* =========================================
   REMOVE DEFAULT HOMEPAGE SEO

   Used only for non-home routes.
========================================= */

function removeDefaultSeo(html) {
  let output = html;

  /* TITLE */

  output = output.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '');

  /* CANONICAL */

  output = output.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '');

  /* META TAGS */

  const removableNames = new Set([
    'description',
    'robots',
    'twitter:card',
    'twitter:title',
    'twitter:description',
    'twitter:image',
    'twitter:creator',
  ]);

  const removableProperties = new Set([
    'og:title',
    'og:description',
    'og:image',
    'og:type',
    'og:url',
    'og:site_name',
    'og:locale',
  ]);

  output = output.replace(/<meta\b[^>]*>/gi, (tag) => {
    const nameMatch = tag.match(/\bname=["']([^"']+)["']/i);

    const propertyMatch = tag.match(/\bproperty=["']([^"']+)["']/i);

    if (nameMatch && removableNames.has(nameMatch[1].toLowerCase())) {
      return '';
    }

    if (
      propertyMatch &&
      removableProperties.has(propertyMatch[1].toLowerCase())
    ) {
      return '';
    }

    return tag;
  });

  return output;
}

/* =========================================
   EXTRACT REACT SEO FROM RENDERED APP

   React 19 supports title/meta/link inside
   page components. We move those elements
   into the final document <head>.
========================================= */

function extractHeadElements(renderedHtml) {
  const headElements = [];

  let bodyHtml = renderedHtml;

  /* TITLE */

  bodyHtml = bodyHtml.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, (match) => {
    headElements.push(match);

    return '';
  });

  /* META */

  bodyHtml = bodyHtml.replace(/<meta\b[^>]*>/gi, (match) => {
    headElements.push(match);

    return '';
  });

  /* LINK */

  bodyHtml = bodyHtml.replace(/<link\b[^>]*>/gi, (match) => {
    headElements.push(match);

    return '';
  });

  return {
    headHtml: headElements.join('\n'),
    bodyHtml,
  };
}

/* =========================================
   OUTPUT PATH

   /about
   becomes:
   dist/about/index.html
========================================= */

function getOutputPath(route) {
  if (route === '/') {
    return path.join(distDir, 'index.html');
  }

  const cleanRoute = route.replace(/^\/+|\/+$/g, '');

  return path.join(distDir, cleanRoute, 'index.html');
}

/* =========================================
   PRERENDER
========================================= */

async function prerender() {
  const originalTemplate = await fs.readFile(templatePath, 'utf8');

  const serverEntryPath = await findServerEntry();

  const serverModule = await import(pathToFileURL(serverEntryPath).href);

  if (typeof serverModule.render !== 'function') {
    throw new Error('SSR entry does not export a render() function.');
  }

  for (const route of routes) {
    console.log(`Prerendering ${route}`);

    const rendered = await serverModule.render(route);

    const { headHtml, bodyHtml } = extractHeadElements(rendered);

    /*
     * Homepage keeps the metadata already
     * defined in the main index.html.
     *
     * Other routes remove the homepage SEO
     * metadata and replace it with the
     * metadata rendered by their component.
     */

    let finalHtml =
      route === '/' ? originalTemplate : removeDefaultSeo(originalTemplate);

    /*
     * Set a single canonical in the generated HTML head for every route.
     * This is deterministic even when React changes how it hoists <link>
     * metadata during server rendering.
     */
    const canonicalUrl =
      'https://www.tabithathorne.co.uk' +
      (route === '/' ? '/' : route === '/rates' ? '/rates/' : route);

    finalHtml = finalHtml.replace(
      /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi,
      ''
    );

    const canonicalTag = ['/404', '/underage', '/application-success'].includes(route)
      ? ''
      : `<link rel="canonical" href="${canonicalUrl}" />`;

    const pageHeadHtml = headHtml
      .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, '');

    finalHtml = finalHtml.replace(
      '</head>',
      `\n${canonicalTag}\n</head>`
    );

    /* INSERT PAGE-SPECIFIC HEAD DATA */

    if (pageHeadHtml.trim()) {
      finalHtml = finalHtml.replace('</head>', `\n${pageHeadHtml}\n</head>`);
    }

    /* INSERT PRERENDERED REACT CONTENT */

    finalHtml = finalHtml.replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered-path="${route}">${bodyHtml}</div>`
    );

    const outputPath = getOutputPath(route);

    await fs.mkdir(path.dirname(outputPath), {
      recursive: true,
    });

    await fs.writeFile(outputPath, finalHtml, 'utf8');

    if (route === '/404') {
      await fs.writeFile(path.join(distDir, '404.html'), finalHtml, 'utf8');
    }

    console.log(`✓ ${route} → ${path.relative(projectRoot, outputPath)}`);
  }

  /*
   * Publish an image sitemap using the final, fingerprinted gallery image URLs.
   * These URLs are read from the generated HTML, so they remain correct after
   * Vite changes asset hashes on future builds.
   */
  const galleryHtml = await fs.readFile(
    path.join(distDir, 'gallery', 'index.html'),
    'utf8'
  );

  const galleryImages = [...galleryHtml.matchAll(
    /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi
  )]
    .map((match) => match[1])
    .filter((src) => /\.(?:avif|webp|png|jpe?g)(?:[?#]|$)/i.test(src))
    .map((src) => new URL(src, 'https://www.tabithathorne.co.uk').href);

  const imagePages = [
    { page: '/gallery', images: galleryImages },
    { page: '/', images: ['https://www.tabithathorne.co.uk/preview.jpg'] },
    ...['london', 'bournemouth', 'southampton', 'portsmouth'].map((city) => ({
      page: `/dominatrix-${city}/`,
      images: [`https://www.tabithathorne.co.uk/location-assets/${city}-hero.webp`],
    })),
  ];

  const escapeXml = (value) => value.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

  const imageSitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...imagePages.map(({ page, images }) => [
      '  <url>',
      `    <loc>${escapeXml('https://www.tabithathorne.co.uk' + page)}</loc>`,
      ...[...new Set(images)].map((url) =>
        `    <image:image><image:loc>${escapeXml(url)}</image:loc></image:image>`
      ),
      '  </url>',
    ].join('\n')),
    '</urlset>',
  ].join('\n');

  await fs.writeFile(
    path.join(distDir, 'image-sitemap.xml'),
    imageSitemap,
    'utf8'
  );

  console.log(`✓ Image sitemap: ${galleryImages.length} gallery images`);

  console.log('');
  console.log('✓ Prerendering complete.');
}

prerender().catch((error) => {
  console.error('');
  console.error('Prerendering failed:');

  console.error(error);

  process.exit(1);
});
