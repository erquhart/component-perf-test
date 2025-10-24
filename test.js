import dotenv from "dotenv";
dotenv.config({ path: ".env.local", quiet: true });

const testNum = process.argv[2];

const siteUrl = process.env.CONVEX_URL.replace(".cloud", ".site");

console.time(`test${testNum}`);
await fetch(`${siteUrl}/test${testNum}`);
console.timeEnd(`test${testNum}`);
