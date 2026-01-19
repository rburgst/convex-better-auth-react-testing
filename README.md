## Convex + Better Auth + React

This is a straight import for the [convex+better auth react sample](https://github.com/get-convex/better-auth/tree/main/examples/react).

It shows problems when trying to create integration tests with better-auth.

To reproduce

```bash
pnpm i
pnpm dev:backend
pnpm dev:build
pnpm test
```

This will produce
```
 FAIL  convex/backend.test.ts > testing > allows admins to create, update, and fetch ports with curated info
Error: Could not find module for: "adapter"
 ❯ performAsyncSyscall node_modules/.pnpm/convex@1.31.5_react@18.3.1/node_modules/convex/dist/esm/server/impl/syscall.js:28:11
 ❯ runUdf node_modules/.pnpm/convex@1.31.5_react@18.3.1/node_modules/convex/dist/esm/server/impl/registration_impl.js:241:18
 ❯ safeGetAuthUser node_modules/.pnpm/@convex-dev+better-auth@0.10.10_@better-auth+core@1.4.15_@better-auth+utils@0.3.0_@bett_d8b4f369a00bb5d3efd525ed2b80affb/node_modules/@convex-dev/better-auth/dist/client/create-client.js:25:26
 ❯ Object.getAuthUser node_modules/.pnpm/@convex-dev+better-auth@0.10.10_@better-auth+core@1.4.15_@better-auth+utils@0.3.0_@bett_d8b4f369a00bb5d3efd525ed2b80affb/node_modules/@convex-dev/better-auth/dist/client/create-client.js:57:22
 ❯ handler convex/todos.ts:23:18
     21|   args: { text: v.string() },
     22|   handler: async (ctx, args) => {
     23|     const user = await authComponent.getAuthUser(ctx);
       |                  ^
```