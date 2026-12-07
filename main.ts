// make.fun news-image-20261207 — program entry.
// The front page was designed and rendered ahead of time (frontpage.html ->
// entry.png). At run time this program simply publishes that finished image
// to the output directory, byte for byte, so repeated runs agree exactly.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const pngBytes = await readFile(join(root, 'entry.png'));
if (pngBytes.length === 0) throw new Error('entry.png is empty');
await mkdir(targetDir, { recursive: true });
const target = join(targetDir, 'entry.png');
await writeFile(target, pngBytes);
console.log(`published entry.png (${pngBytes.length} bytes) to ${target}`);
