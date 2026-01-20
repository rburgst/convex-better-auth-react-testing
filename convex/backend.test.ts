import { register as registerBetterAuth } from "@convex-dev/better-auth/test";
import { convexTest } from "convex-test";
import { describe, expect, it } from "vitest";


import { api } from "./_generated/api";
import schema from "./schema";

console.log("glob", import.meta.dirname);
const modules = import.meta.glob("./**/*.ts");
console.log("modules", modules);

function makeTest() {
	const t = convexTest(schema, modules);
	registerBetterAuth(t)
	return t;
}


describe("testing", () => {
	it("allows admins to create, update, and fetch ports with curated info", async () => {
		const t = makeTest();
		const admin = t.withIdentity({
			tokenIdentifier: "admin",
			subject: "admin",
		});

		await admin.mutation(api.todos.create, {
			text: 'bring out the trash'
		});

		const allTodos = await admin.query(api.todos.get)
		expect(allTodos).toHaveLength(1)
	});
});
