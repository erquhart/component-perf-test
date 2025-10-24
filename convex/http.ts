import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";

const http = httpRouter();

http.route({
  path: "/test",
  method: "GET",
  handler: httpAction(async () => new Response("OK", { status: 200 }))
});

export default http;
