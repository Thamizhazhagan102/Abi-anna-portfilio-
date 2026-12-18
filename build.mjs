import { cp, mkdir, rm } from 'node:fs/promises';

const outDir = 'dist';
const publicEntries = ['index.html', 'styles.css', 'app.js', 'assets'];

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const entry of publicEntries) {
  await cp(entry, `${outDir}/${entry}`, { recursive: true });
}

console.log(`Built static portfolio in ./${outDir}`);
