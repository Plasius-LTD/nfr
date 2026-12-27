import React from "react";
import { fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  page, setAnalyticsSink, track, trackPerf, withInteractionTracking,
} from "../src/index.js";

const throwingSink = () => {
  const fail = () => { throw new Error("synthetic sink failure"); };
  return { track: vi.fn(fail), page: vi.fn(fail) };
};

afterEach(() => {
  setAnalyticsSink({ track: vi.fn() });
});

describe("legacy analytics handoff", () => {
  it.each([
    ["track", () => track("synthetic")],
    ["page", () => page("synthetic")],
    ["trackPerf", () => trackPerf({ category: "resource", name: "synthetic" })],
  ] as const)("isolates a synchronous %s failure without retrying", (_, send) => {
    const sink = throwingSink();
    setAnalyticsSink(sink);
    expect(send).not.toThrow();
    expect(sink.track.mock.calls.length + sink.page.mock.calls.length).toBe(1);
  });

  it("preserves the receiver, optional page and event shape after replacement", () => {
    setAnalyticsSink(throwingSink());
    track("before");
    const sink = { track: vi.fn(), page: vi.fn() };
    setAnalyticsSink(sink);
    const props = { value: 1 };
    track("after", props);
    trackPerf({ category: "resource", name: "sample", ts: 0 });
    page("view", props);
    expect(sink.track.mock.contexts).toEqual([sink, sink]);
    expect(sink.page.mock.contexts[0]).toBe(sink);
    expect(sink.track.mock.calls).toEqual([
      [{ name: "after", props, ts: expect.any(Number) }],
      [{ name: "perf", props: { category: "resource", name: "sample" }, ts: 0 }],
    ]);
    expect(sink.page).toHaveBeenCalledExactlyOnceWith("view", props);
    setAnalyticsSink({ track: sink.track });
    expect(() => page("absent")).not.toThrow();
    expect(sink.track).toHaveBeenCalledTimes(2);
  });

  it("keeps host handlers and reports no uncaught interaction errors", () => {
    const sink = throwingSink();
    setAnalyticsSink(sink);
    const errors = vi.fn((event: ErrorEvent) => event.preventDefault());
    const actions: string[] = [];
    const Button = withInteractionTracking(() => (
      <button onKeyDown={e => actions.push(e.key)}
        onPointerUp={() => actions.push("pointerup")}
        onClick={() => actions.push("click")}>Test</button>
    ));
    const { getByRole } = render(<Button />);
    const button = getByRole("button");
    window.addEventListener("error", errors);
    try {
      for (const key of ["Enter", " ", "a"]) fireEvent.keyDown(button, { key });
      fireEvent.pointerUp(button, { button: 0, pointerType: "mouse" });
      fireEvent.click(button);
    } finally {
      window.removeEventListener("error", errors);
    }
    expect(actions).toEqual(["Enter", " ", "a", "pointerup", "click"]);
    expect(sink.track).toHaveBeenCalledTimes(3);
    expect(errors).not.toHaveBeenCalled();
  });
});
