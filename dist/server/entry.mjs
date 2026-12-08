import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_BriXdlAB.mjs';
import { manifest } from './manifest_Bbhv_UHL.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/blog.astro.mjs');
const _page3 = () => import('./pages/galeri.astro.mjs');
const _page4 = () => import('./pages/katalog.astro.mjs');
const _page5 = () => import('./pages/layanan.astro.mjs');
const _page6 = () => import('./pages/minta-penawaran.astro.mjs');
const _page7 = () => import('./pages/portofolio.astro.mjs');
const _page8 = () => import('./pages/produk/_slug_.astro.mjs');
const _page9 = () => import('./pages/produk.astro.mjs');
const _page10 = () => import('./pages/tentang-kami.astro.mjs');
const _page11 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/blog.astro", _page2],
    ["src/pages/galeri.astro", _page3],
    ["src/pages/katalog.astro", _page4],
    ["src/pages/layanan.astro", _page5],
    ["src/pages/minta-penawaran.astro", _page6],
    ["src/pages/portofolio.astro", _page7],
    ["src/pages/produk/[slug].astro", _page8],
    ["src/pages/produk/index.astro", _page9],
    ["src/pages/tentang-kami.astro", _page10],
    ["src/pages/index.astro", _page11]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = undefined;
const _exports = createExports(_manifest);
const __astrojsSsrVirtualEntry = _exports.default;
const handler = _exports['handler'];
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, handler, pageMap };
