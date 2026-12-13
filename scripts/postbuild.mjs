// Angular prerenders every known route. For unknown URLs, Cloudflare serves 404.html
// with a real 404 status; the client-side app then shows the "not found" page.
import { copyFileSync } from 'node:fs';
const out = 'dist/portfolio/browser';
copyFileSync(`${out}/index.csr.html`, `${out}/404.html`);
console.log('postbuild: wrote 404.html');
