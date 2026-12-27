import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypePicture from '../../packages/rehype-picture/index.mjs';
import webAdresy from '../../packages/web-adresy/index.mjs';
import imageSizes from './src/data/image-sizes.json' with { type: 'json' };
import imageHashes from './src/data/image-hashes.json' with { type: 'json' };

export default defineConfig({
  // Dočasná adresa. Ostrou doplní webAdresy() podle web-adresy.json; tady neměnit.
  site: 'https://horologie-cz.pages.dev',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  markdown: {
    rehypePlugins: [
      [rehypePicture, {
        imageSizes,
        imageHashes,
        wrapInPicture: true,
        // Přepíná se ve web-adresy.json (fotky).
        cdnBase: 'https://pub-e96bd8c658664b38af73a48cb8872b60.r2.dev',
      }],
    ],
  },
  integrations: [mdx(), sitemap({ serialize: (item) => ({ ...item, url: item.url.endsWith('/') ? item.url : `${item.url}/` }), }), webAdresy('horologie')],
  vite: {
    plugins: [tailwindcss()],
  },
});
