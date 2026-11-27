import type React from "react";

export default function ScrollTopButton(): React.JSX.Element {
  return (
    <button className="scroll-top" id="scroll-top" type="button" title="Scroll to top" aria-label="Scroll to top">
      ↑
    </button>
  );
}
