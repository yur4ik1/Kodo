import type { CSSProperties } from "react";

type Node = [x: number, y: number];

/* Grid crossings that carry an indigo node, counted in cells (see .k-node).
   Centred panels keep their text in the middle, so nodes sit around it. */
const CENTRED_NODES: Node[] = [
  [1, 1],
  [2, 3],
  [5, 0],
  [8, 1],
  [7, 4],
  [1, 5],
  [6, 6],
];

/* Split heroes (art left, text right) fill the width: only the corners and
   the gap under the art stay empty. */
export const SPLIT_NODES: Node[] = [
  [1, 1],
  [5, 0],
  [8, 1],
  [4, 5],
  [8, 5],
];

/* Brand backdrop for the big panels: faint grid, indigo nodes on its
   crossings, dot patches and thin arcs, as on the brand reference.
   Decorative only; .k-blueprint keeps the middle clear for the text. */
export default function Blueprint({ nodes = CENTRED_NODES }: { nodes?: Node[] }) {
  return (
    <div aria-hidden="true" className="k-blueprint">
      {nodes.map(([x, y]) => (
        <span key={`${x}-${y}`} className="k-node" style={{ "--x": x, "--y": y } as CSSProperties} />
      ))}
      <span className="k-dots top-[8%] left-[12%] h-[120px] w-[200px]" />
      <span className="k-dots top-[68%] right-[3%] h-[140px] w-[180px]" />
      <span className="k-dots bottom-[5%] left-[36%] h-[90px] w-[220px]" />
      <svg className="k-arcs" viewBox="0 0 1000 600" preserveAspectRatio="none">
        <path d="M-20 470 C 130 330, 300 320, 470 560" />
        <path d="M760 90 C 850 72, 930 40, 1020 -20" />
        <path d="M560 640 C 720 540, 880 500, 1020 488" />
      </svg>
    </div>
  );
}
