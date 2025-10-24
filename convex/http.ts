import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { components } from "./_generated/api";

const http = httpRouter();

http.route({
  path: "/test",
  method: "GET",
  handler: httpAction(async () => new Response("OK", { status: 200 })),
});

http.route({
  path: "/test2",
  method: "GET",
  handler: httpAction(async (ctx) => {
    console.time("test2 execution");
    await ctx.runQuery(components.test.myFunctions.noop);
    const response = new Response("OK", { status: 200 });
    console.timeEnd("test2 execution");
    return response;
  }),
});

export default http;
