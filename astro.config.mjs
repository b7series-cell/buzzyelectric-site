// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Local dev and builds serve from "/". The GitHub Pages build sets PAGES_BASE
// (for example "/buzzyelectric-site") because a project site lives under a sub-path.
const base = process.env.PAGES_BASE || '/';

// Pages use root-relative links ("/v2", "/buzzy/leap.png"). When a base is set,
// prefix them in the built HTML so they resolve under the sub-path.
function prefixRootLinks() {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (base === '/') return;
        const prefix = base.replace(/\/$/, '');
        const root = fileURLToPath(dir);
        const walk = async (d) => {
          for (const entry of await readdir(d, { withFileTypes: true })) {
            const p = join(d, entry.name);
            if (entry.isDirectory()) await walk(p);
            else if (p.endsWith('.html')) {
              const html = await readFile(p, 'utf8');
              const already = new RegExp(`^${prefix}(/|$)`);
              const out = html.replace(/(\s(?:href|src|poster|action)=")(\/(?!\/)[^"]*)"/g, (m, attr, url) =>
                already.test(url) ? m : `${attr}${prefix}${url}"`,
              );
              await writeFile(p, out);
            }
          }
        };
        await walk(root);
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://b7series-cell.github.io',
  base,
  integrations: [prefixRootLinks()],
});
