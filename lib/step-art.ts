/**
 * Line drawings for the three Approach steps. Finance-abstract, drawn on a
 * 300 × 300 grid:
 * - converge: many paths meeting one focus (Curate)
 * - matrix: a grid with one stepped path through it (Assess)
 * - ascent: a rising curve with a few marked points (Select)
 */
export type DrawingName = 'converge' | 'matrix' | 'ascent';

export type StepArt = {
  guides: string[];
  lines: string[];
  accent: string[];
  dots: [number, number, number?][];
};

export const drawings: Record<DrawingName, StepArt> = {
  converge: {
    guides: ['M150 28V272', 'M22 150H278', 'M232 118A32 32 0 1 1 231.9 118'],
    lines: [
      'M22 50L232 150',
      'M22 76L232 150',
      'M22 102L232 150',
      'M22 128L232 150',
      'M22 172L232 150',
      'M22 224L232 150',
      'M22 250L232 150',
    ],
    accent: ['M22 198L232 150', 'M244 150H278'],
    dots: [
      [22, 198, 3.5],
      [232, 150, 4.5],
    ],
  },
  matrix: {
    guides: [
      'M50 60V240',
      'M95 60V240',
      'M140 60V240',
      'M185 60V240',
      'M230 60V240',
      'M275 60V240',
      'M50 60H275',
      'M50 105H275',
      'M50 150H275',
      'M50 195H275',
      'M50 240H275',
      'M50 240L275 60',
    ],
    lines: ['M50 60H275V240H50Z'],
    accent: ['M50 195H140V150H230V105H275'],
    dots: [
      [50, 195, 3.4],
      [140, 195, 3.2],
      [140, 150, 3.2],
      [230, 150, 3.2],
      [230, 105, 3.2],
      [275, 105, 4],
    ],
  },
  ascent: {
    guides: ['M28 258H276', 'M152 258V180', 'M206 258V126'],
    lines: [
      'M24 258C92 246 136 226 176 196S238 142 276 118',
      'M40 232C92 220 124 200 146 174S196 116 220 92',
    ],
    accent: ['M24 244C84 234 122 212 152 180S224 104 276 70'],
    dots: [
      [24, 244, 3.2],
      [152, 180, 3.6],
      [206, 126, 3.2],
      [276, 70, 4.4],
    ],
  },
};
