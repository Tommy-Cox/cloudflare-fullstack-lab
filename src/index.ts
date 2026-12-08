interface Env { GREETING: string }

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/") return new Response(`${env.GREETING} 💌`);
    if (url.pathname === "/api/ping" && req.method === "GET") {
      return Response.json({ ok: true, colo: req.cf?.colo, at: Date.now() });
    }
    if (url.pathname === "/api/time" && req.method === "GET") {
      const tz = (req.cf?.timezone as string) ?? "UTC";
      const currentTime = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "shortOffset",
      }).format(new Date());
    
      return Response.json({ yourTimeZone: tz, currentTime });
}
    return new Response("not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;