import { useState } from "react";

/**
 * For a group where one item is always highlighted, like the home menu: it starts on the first, and
 * stays on whichever was last hovered or reached with the keyboard.
 */
export function useHighlight(first: string) {
  const [lit, setLit] = useState(first);
  return {
    isLit: (item: string) => lit === item,
    follow: (item: string) => ({ onPointerEnter: () => setLit(item), onFocus: () => setLit(item) }),
  };
}
