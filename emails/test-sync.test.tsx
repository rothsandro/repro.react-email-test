import { cleanup, render, screen } from "@testing-library/react";
import Email from "./vercel-invite-user";
import { describe, test, expect, afterEach } from "vitest";

describe("Test Sync", () => {
  afterEach(() => cleanup());

  test("test 1", () => {
    render(<Email />);

    expect(screen.getByText("Join the team")).toBeTruthy();
  });

  test("test 2", () => {
    render(<Email />);

    expect(screen.getByText("Join the team")).toBeTruthy();
  });
});
