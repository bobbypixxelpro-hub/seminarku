import { e as defineMiddleware, s as sequence } from './chunks/render-context_AxSrQA_R.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_BrbTWiGr.mjs';
import '@astrojs/internal-helpers/path';
import 'piccolore';
import './chunks/astro/server_BaKeJJqI.mjs';
import 'clsx';

const onRequest$1 = defineMiddleware(async (_context, next) => {
  const response = await next();
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return response;
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
