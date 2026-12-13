// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { CopyOnClick } from "./CopyOnClick";

afterEach(() => {
  cleanup();
});

describe("CopyOnClick", () => {
  it("copies on a click anywhere inside", () => {
    const onCopy = vi.fn();
    render(<CopyOnClick onCopy={onCopy}><span>address</span></CopyOnClick>);
    fireEvent.click(screen.getByText("address"));
    expect(onCopy).toHaveBeenCalledTimes(1);
  });

  it("leaves a click on a button inside to that button", () => {
    const onCopy = vi.fn();
    render(<CopyOnClick onCopy={onCopy}><button type="button">copy</button></CopyOnClick>);
    fireEvent.click(screen.getByRole("button"));
    expect(onCopy).not.toHaveBeenCalled();
  });
});
