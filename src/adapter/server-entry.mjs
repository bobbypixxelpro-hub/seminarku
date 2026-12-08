import { NodeApp } from 'astro/app/node';

export function createExports(manifest) {
  const app = new NodeApp(manifest);
  const handler = async (req, res) => {
    const request = NodeApp.createRequest(req);
    const routeData = app.match(request);
    const response = await app.render(request, { routeData, addCookieHeader: true });
    await NodeApp.writeResponse(response, res);
  };
  return { default: handler, handler };
}
