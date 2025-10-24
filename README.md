# Component performance demo

This demo runs an http action that returns a 200, with the Agent component installed.

- npm install
- npm run dev
- separately, npx convex logs --success

Functions

- npm run test1: http request to /test endpoint
- npm run test2: http request to /test2 endpoint

Test cases

- initial: agent and local components commented out in convex.config.ts
- with components: uncomment component registrations

Near us-east-1:

- test1: no component, ~120ms for initial request after deployment and ~9ms thereafter
- test1: with agent component, ~145ms initial, ~25ms thereafter

Added test2 to include a component query with no logic so pure infra perf can be measured.
