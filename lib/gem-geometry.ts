/**
 * Line drawings built from the geometry of a step cut (the "emerald cut"): a
 * rectangle with its corners removed, stepped inwards in parallel facets.
 *
 * Cherry-picked from the zip's src/lib/gem-geometry.ts. Used for the gem mark
 * (pending leadership card, folio crest) and the three Approach drawings.
 */
type Point = readonly [x: number, y: number];

type Cut = {
  cx: number;
  cy: number;
  width: number;
  height: number;
  /** How much of each corner is cut away. */
  corner: number;
};

const round = (value: number) => Math.round(value * 100) / 100;

function toPath(points: readonly Point[], closed = true): string {
  const commands = points.map(
    ([x, y], index) => `${index === 0 ? 'M' : 'L'}${round(x)} ${round(y)}`,
  );
  return commands.join('') + (closed ? 'Z' : '');
}

/** The outline moved inwards by `inset`, clockwise from the top left. */
function outline(cut: Cut, inset: number): Point[] {
  const { cx, cy } = cut;
  const w = cut.width / 2 - inset;
  const h = cut.height / 2 - inset;
  // Moving a 45 degree edge inwards shortens the corner by this ratio.
  const c = cut.corner - inset * (2 - Math.SQRT2);
  return [
    [cx - w + c, cy - h],
    [cx + w - c, cy - h],
    [cx + w, cy - h + c],
    [cx + w, cy + h - c],
    [cx + w - c, cy + h],
    [cx - w + c, cy + h],
    [cx - w, cy + h - c],
    [cx - w, cy - h + c],
  ];
}

export function stepCut(cut: Cut, insets: readonly number[]) {
  const rings = insets.map((inset) => outline(cut, inset));
  const outer = rings[0];
  const inner = rings[rings.length - 1];

  return {
    rings: rings.map((ring) => toPath(ring)),
    ribs: outer.map((point, i) => toPath([point, inner[i]], false)).join(''),
    /** One facet: the area between two rings along one side (0 is the top). */
    facet(ring: number, side: number): string {
      const next = (side + 1) % 8;
      return toPath([
        rings[ring][side],
        rings[ring][next],
        rings[ring + 1][next],
        rings[ring + 1][side],
      ]);
    },
  };
}

export type DrawingName = 'rough' | 'plan' | 'pair';

export type DrawingData = {
  /** Base lines, always visible. */
  still: string[];
  /** Faint dashed construction lines, always visible. */
  guides: string[];
  /** Gold lines, drawn in on scroll where supported. */
  drawn: string[];
  /** Facets catching the light. */
  lit: { d: string; opacity: number }[];
};

/* Source: a rough crystal, as it comes out of the ground. */
const roughOutline: Point[] = [
  [118, 40],
  [176, 28],
  [214, 52],
  [236, 118],
  [230, 206],
  [200, 262],
  [142, 274],
  [98, 246],
  [82, 168],
  [88, 92],
];

const rough: DrawingData = {
  still: [
    toPath(roughOutline),
    'M118 40L128 84L196 78L214 52M128 84L88 92M196 78L236 118M128 84L176 28L196 78',
    'M128 84L124 232L204 226L196 78M124 232L98 246M124 232L82 168M204 226L200 262M204 226L230 206M124 232L142 274L204 226',
  ],
  guides: [],
  // Growth lines, the natural ridges across the face of a crystal.
  drawn: [
    'M133 112L170 109',
    'M156 128L194 125',
    'M131 146L186 142',
    'M146 162L198 158',
    'M129 180L162 178',
    'M150 196L199 192',
    'M130 212L180 208',
  ],
  lit: [],
};

/* Assess: the cut planned inside the rough, with its axes and proportions. */
const planned = stepCut(
  { cx: 159, cy: 152, width: 104, height: 148, corner: 27 },
  [0, 11, 22],
);

const plan: DrawingData = {
  still: [toPath(roughOutline)],
  guides: ['M159 8V296', 'M52 152H266'],
  drawn: [
    ...planned.rings,
    planned.ribs,
    'M48 78V226M42 78H54M42 226H54',
    'M107 292H211M107 286V298M211 286V298',
  ],
  lit: [],
};

/* Partner: a matched pair, the trade's term for two stones cut as one set. */
const matchedPair = [97, 223].map((cx) =>
  stepCut({ cx, cy: 151, width: 104, height: 148, corner: 27 }, [0, 11, 22, 33]),
);

const pair: DrawingData = {
  still: matchedPair.map((stone) => stone.rings[0]),
  guides: [],
  drawn: matchedPair.flatMap((stone) => [...stone.rings.slice(1), stone.ribs]),
  lit: matchedPair.flatMap((stone) => [
    { d: stone.facet(0, 7), opacity: 0.5 },
    { d: stone.facet(0, 0), opacity: 0.32 },
    { d: stone.facet(1, 6), opacity: 0.22 },
    { d: stone.facet(1, 7), opacity: 0.32 },
    { d: stone.facet(2, 2), opacity: 0.32 },
    { d: stone.facet(2, 3), opacity: 0.5 },
    { d: stone.facet(1, 4), opacity: 0.16 },
  ]),
};

export const drawings: Record<DrawingName, DrawingData> = { rough, plan, pair };
