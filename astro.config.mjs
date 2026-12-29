import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// The site is written to live at the top of a domain (links such as /contact and
// /images/logo.png). Before the real domain is connected, GitHub Pages serves it from a
// sub-folder (https://<owner>.github.io/<repository>/). Setting SITE_BASE to that
// sub-folder, for example SITE_BASE=/csssecurity, makes the build add it to every link.
// Leave SITE_BASE unset for a normal build.
const base = (process.env.SITE_BASE || '/').replace(/\/+$/, '');

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function listFiles(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(path)));
    else files.push(path);
  }
  return files;
}

const addBaseToLinks = {
  name: 'add-base-to-links',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      if (!base) return;
      const out = fileURLToPath(dir);
      // Only paths that really exist in the built site get the prefix.
      const names = (await readdir(out)).map(escapeRegExp).join('|');
      const link = new RegExp(`(["'(])/(?:(?:${names})(?=[/"'#?)\\s])|(?=["'#?]))`, 'g');
      let changed = 0;
      for (const file of await listFiles(out)) {
        if (!/\.(html|css|js)$/.test(file)) continue;
        const before = await readFile(file, 'utf8');
        const after = before.replace(link, (match, lead) => `${lead}${base}${match.slice(1)}`);
        if (after !== before) {
          await writeFile(file, after);
          changed += 1;
        }
      }
      logger.info(`Added ${base} to the links in ${changed} files.`);
    },
  },
};

export default defineConfig({
  site: 'https://www.csssecurity.in',
  base: base || '/',
  integrations: [addBaseToLinks],
});
