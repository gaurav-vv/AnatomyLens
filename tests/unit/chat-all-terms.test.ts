import { describe, expect, it, vi } from "vitest";
import { buildMessages, parseChatRequest } from "@/lib/ai/grounding";
import { CHAT_URL } from "@/lib/ai/client";

// Mock explanationFor to return null for zinc so we can exercise the
// "recognized term without a curated explanation" code path (buildTermFacts).
vi.mock("@/lib/medical/explanations", async (importOriginal) => {
  const orig = await importOriginal<typeof import("@/lib/medical/explanations")>();
  return {
    ...orig,
    explanationFor: (term: string | undefined | null) => (term === "zinc" ? null : orig.explanationFor(term)),
  };
});

describe("chat for every recognized test", () => {
  it("accepts a recognized test without a curated explanation and grounds it in terminology only", () => {
    const req = parseChatRequest({ term: "zinc", status: "NORMAL", question: "What is zinc?", history: [] });
    expect("error" in req).toBe(false);
    const [system] = buildMessages(req as Exclude<typeof req, { error: string }>);
    expect(system!.content).toContain("Zinc");
    expect(system!.content).toContain("no detailed explanation for this test yet");
    expect(system!.content).toMatch(/ONLY the FACTS/);
  });
  it("still rejects tests the app does not recognize", () => {
    expect("error" in parseChatRequest({ term: "imaginary_test_xyz123", status: "NORMAL", question: "x", history: [] })).toBe(true);
  });
  it("the configured URL never keeps stray spaces or a trailing slash", () => {
    expect(CHAT_URL).toBe(CHAT_URL.trim());
    expect(CHAT_URL.endsWith("/")).toBe(false);
  });
});
