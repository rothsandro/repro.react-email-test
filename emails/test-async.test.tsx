import { cleanup, render, screen } from "@testing-library/react";
import Email from "./vercel-invite-user";
import { describe, test, expect, afterEach } from "vitest";

describe("Test Async", () => {
  afterEach(() => cleanup());

  test("test 1", async () => {
    render(<Email />);

    expect(await screen.findByText("Join the team")).toBeTruthy();
  });

  test("test 2", () => {
    render(<Email />);

    expect(screen.getByText("Join the team")).toBeTruthy();
  });
});
