import { defineApp } from "convex/server";
import agent from "@convex-dev/agent/convex.config";
import test from "./testComponent/convex.config";

const app = defineApp();
//app.use(test);
//app.use(agent);

export default app;
