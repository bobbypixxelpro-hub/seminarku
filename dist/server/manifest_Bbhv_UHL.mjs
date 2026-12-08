import '@astrojs/internal-helpers/path';
import '@astrojs/internal-helpers/remote';
import 'piccolore';
import { o as decodeKey } from './chunks/astro/server_BaKeJJqI.mjs';
import 'clsx';
import './chunks/astro-designed-error-pages_BrbTWiGr.mjs';
import 'es-module-lexer';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/noop-middleware_0yTMZ5Dp.mjs';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///D:/furniture/","cacheDir":"file:///D:/furniture/node_modules/.astro/","outDir":"file:///D:/furniture/dist/","srcDir":"file:///D:/furniture/src/","publicDir":"file:///D:/furniture/public/","buildClientDir":"file:///D:/furniture/dist/client/","buildServerDir":"file:///D:/furniture/dist/server/","adapterName":"local-node-adapter","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/?$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/blog","isIndex":false,"type":"page","pattern":"^\\/blog\\/?$","segments":[[{"content":"blog","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/blog.astro","pathname":"/blog","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/galeri","isIndex":false,"type":"page","pattern":"^\\/galeri\\/?$","segments":[[{"content":"galeri","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/galeri.astro","pathname":"/galeri","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/katalog","isIndex":false,"type":"page","pattern":"^\\/katalog\\/?$","segments":[[{"content":"katalog","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/katalog.astro","pathname":"/katalog","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/layanan","isIndex":false,"type":"page","pattern":"^\\/layanan\\/?$","segments":[[{"content":"layanan","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/layanan.astro","pathname":"/layanan","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/minta-penawaran","isIndex":false,"type":"page","pattern":"^\\/minta-penawaran\\/?$","segments":[[{"content":"minta-penawaran","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/minta-penawaran.astro","pathname":"/minta-penawaran","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/portofolio","isIndex":false,"type":"page","pattern":"^\\/portofolio\\/?$","segments":[[{"content":"portofolio","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/portofolio.astro","pathname":"/portofolio","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/produk/[slug]","isIndex":false,"type":"page","pattern":"^\\/produk\\/([^/]+?)\\/?$","segments":[[{"content":"produk","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/produk/[slug].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/produk","isIndex":true,"type":"page","pattern":"^\\/produk\\/?$","segments":[[{"content":"produk","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/produk/index.astro","pathname":"/produk","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/tentang-kami","isIndex":false,"type":"page","pattern":"^\\/tentang-kami\\/?$","segments":[[{"content":"tentang-kami","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/tentang-kami.astro","pathname":"/tentang-kami","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["D:/furniture/src/pages/404.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/blog.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/galeri.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/index.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/katalog.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/layanan.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/minta-penawaran.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/portofolio.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/produk/[slug].astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/produk/index.astro",{"propagation":"none","containsHead":true}],["D:/furniture/src/pages/tentang-kami.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:src/pages/404@_@astro":"pages/404.astro.mjs","\u0000@astro-page:src/pages/blog@_@astro":"pages/blog.astro.mjs","\u0000@astro-page:src/pages/galeri@_@astro":"pages/galeri.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/katalog@_@astro":"pages/katalog.astro.mjs","\u0000@astro-page:src/pages/layanan@_@astro":"pages/layanan.astro.mjs","\u0000@astro-page:src/pages/minta-penawaran@_@astro":"pages/minta-penawaran.astro.mjs","\u0000@astro-page:src/pages/portofolio@_@astro":"pages/portofolio.astro.mjs","\u0000@astro-page:src/pages/produk/[slug]@_@astro":"pages/produk/_slug_.astro.mjs","\u0000@astro-page:src/pages/produk/index@_@astro":"pages/produk.astro.mjs","\u0000@astro-page:src/pages/tentang-kami@_@astro":"pages/tentang-kami.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000astro-internal:middleware":"_astro-internal_middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_Bbhv_UHL.mjs","D:/furniture/node_modules/astro/dist/assets/services/noop.js":"chunks/noop_AEl8lsd_.mjs","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/assets/css/style.css","/assets/img/about-production.svg","/assets/img/hero-seminarkit.svg","/assets/img/kit-agenda.svg","/assets/img/kit-ekonomis.svg","/assets/img/kit-eksklusif.svg","/assets/img/kit-hampers.svg","/assets/img/kit-lanyard.svg","/assets/img/kit-pulpen.svg","/assets/img/kit-totebag.svg","/assets/img/kit-tumbler.svg","/assets/img/kit-vip.svg","/assets/img/kit-welcome.svg","/assets/img/poster-ai.svg","/assets/img/poster-bisnis.svg","/assets/img/poster-desain.svg","/assets/img/poster-karier.svg","/assets/img/poster-security.svg","/assets/img/speaker-1.svg","/assets/img/speaker-2.svg","/assets/img/speaker-3.svg","/assets/img/speaker-4.svg","/assets/img/speaker-5.svg","/assets/js/app.js"],"buildFormat":"directory","checkOrigin":false,"allowedDomains":[],"actionBodySizeLimit":1048576,"serverIslandNameMap":[],"key":"hREJaZPdAcOyExiaCvkXny+ed/n9IDqP8iGnHZvdmK8="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
