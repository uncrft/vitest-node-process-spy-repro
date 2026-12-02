import { cwd } from "node:process";
import { expect, test, vi } from "vitest";

vi.mock("node:process", { spy: true });

test("spies on process.cwd", () => {
  cwd();
  expect(cwd).toHaveBeenCalled();
});
