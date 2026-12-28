import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import rehypePicture from '../../packages/rehype-picture/index.mjs';
import rehypeDeadlink from '../../packages/rehype-deadlink/index.mjs';
import rehypeEditorialNotes from '../../packages/rehype-editorial-notes/index.mjs';
import webAdresy from '../../packages/web-adresy/index.mjs';
import remarkDirective from 'remark-directive';
import remarkCshDirectives from '../../packages/remark-csh-directives/index.mjs';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import imageSizes from './src/data/image-sizes.json' with { type: 'json' };
import imageHashes from './src/data/image-hashes.json' with { type: 'json' };
import deadLinks from './src/data/dead-links.json' with { type: 'json' };

// Build-time discovery draft articles (frontmatter `draft: true`).
// Sitemap je vygenerován z rendered pages, takže draft articles by tam
// jinak skončily. Vyřezáváme je tady — vedle catalog filtr (build-catalog.ts
// drafty skip) tvoří kompletní pipeline pro draft hide.
const __dirname = dirname(fileURLToPath(import.meta.url));
const contentDir = join(__dirname, '../../content/hodinarium-eu');
const draftSlugs = new Set();
try {
  for (const f of readdirSync(contentDir)) {
    if (!f.endsWith('.md') && !f.endsWith('.mdx')) continue;
    const txt = readFileSync(join(contentDir, f), 'utf8');
    if (/^draft:\s*true\s*$/m.test(txt)) {
      draftSlugs.add(f.replace(/\.(md|mdx)$/, ''));
    }
  }
} catch { /* missing content/, OK */ }

export default defineConfig({
  // Dočasná adresa. Ostrou doplní webAdresy() podle web-adresy.json; tady neměnit.
  site: 'https://hodinarium-eu.pages.dev',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  markdown: {
    remarkPlugins: [
      // remark-directive parsuje `::name{attr=value}` syntax do AST.
      // Musí být PŘED remarkCshDirectives, který tyto direktivy mapuje na komponenty.
      remarkDirective,
      // imageSizes → ::photo v .md emituje multi-width srcset (A.34).
      [remarkCshDirectives, { imageSizes, imageHashes }],
      // remark-math: `$inline$` a `$$display$$` LaTeX matematické výrazy
      remarkMath,
    ],
    rehypePlugins: [
      [rehypePicture, {
        imageSizes,
        imageHashes,
        wrapInPicture: true,
        // Přepíná se ve web-adresy.json (fotky).
        cdnBase: 'https://pub-e96bd8c658664b38af73a48cb8872b60.r2.dev',
      }],
      // rehype-katex: převede math AST nodes (z remark-math) na HTML.
      // Vyžaduje KaTeX CSS v Base.astro (https://katex.org/docs/font.html).
      rehypeKatex,
      // rehype-deadlink: označí externí odkazy nedostupné při posledním
      // auditu (src/data/dead-links.json) class `link-dead` + ⚠ marker.
      [rehypeDeadlink, { deadUrls: deadLinks.urls, checkedDate: deadLinks._meta.generated }],
      // rehype-editorial-notes: blockquoty „Editorská poznámka…" dostanou
      // třídu `editorial-note` (ztlumení aparátu + toggle v edicích).
      rehypeEditorialNotes,
    ],
  },
  integrations: [
    // mdx() integrace MUSÍ dostat directive plugins explicitně.
    // Default `extendMarkdownConfig: true` přebírá plugins z markdown
    // config, ale micromark-extension-directive (registrovaný přes
    // remark-directive) se musí inicializovat v MDX parseru SPECIFICKY,
    // aby `::name{...}` syntax fungovala v .mdx souborech.
    mdx({
      remarkPlugins: [remarkDirective, [remarkCshDirectives, { imageSizes, imageHashes }], remarkMath],
      // rehype-deadlink musí být explicitně i tady — mdx() nepřebírá markdown
      // rehypePlugins spolehlivě, takže bez tohoto by .mdx body odkazy
      // (hodinaři medailony, tabor…) nedostaly ⚠ marker. Stejné options.
      rehypePlugins: [
        // rehype-picture i tady — mdx() nepřebírá markdown rehypePlugins,
        // bez tohoto by .mdx obrázky zůstaly raw `/img/` (bez R2 + bez
        // AVIF/WebP <picture>). Stejné options jako v markdown configu.
        [rehypePicture, {
          imageSizes,
          imageHashes,
          wrapInPicture: true,
          cdnBase: 'https://pub-e96bd8c658664b38af73a48cb8872b60.r2.dev',
        }],
        rehypeKatex,
        [rehypeDeadlink, { deadUrls: deadLinks.urls, checkedDate: deadLinks._meta.generated }],
        rehypeEditorialNotes,
      ],
    }),
    sitemap({
      // Skutečné adresy mají koncové lomítko (viz src/utils/canonicalUrl.ts).
      serialize: (item) => ({ ...item, url: item.url.endsWith('/') ? item.url : `${item.url}/` }),
      filter: (page) => {
        // /redakce a /redakce/* je gated pro editory — z indexace ven.
        // Pozor: `/redakce` (bez trailing) by `/redakce/` includes nezachytil,
        // proto explicit endsWith check.
        if (page.includes('/redakce/') || page.endsWith('/redakce')) return false;
        // /admin/* (Sveltia CMS) — taky ne.
        if (page.includes('/admin/')) return false;
        // /og-preview — interní dev page (preview OG karet pro design review).
        if (page.endsWith('/og-preview') || page.endsWith('/og-preview/')) return false;
        // Draft articles — vyloučit z sitemap.
        for (const slug of draftSlugs) {
          if (page.includes(`/${slug}`)) return false;
        }
        return true;
      },
    }),
    // Musí zůstat poslední: upravuje hotové soubory včetně sitemapy.
    webAdresy('hodinarium'),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
