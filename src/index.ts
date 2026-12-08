interface Env { GREETING: string }

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/") return new Response(`${env.GREETING} 💌`);
    if (url.pathname === "/api/ping" && req.method === "GET") {
      return Response.json({ ok: true, colo: req.cf?.colo, at: Date.now() });
    }
    return new Response("not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;