import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { WindowTitleBar } from "./WindowTitleBar.tsx";

describe("WindowTitleBar", () => {
  it("renders Deftly Bot title and geometric logo", () => {
    const html = renderToStaticMarkup(<WindowTitleBar />);
    expect(html).toContain("Deftly Bot");
    expect(html).toContain("<svg");
  });
});
