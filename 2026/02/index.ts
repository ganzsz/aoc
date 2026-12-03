import { lines } from '../utils.ts';

const distances: {
  r: Set
  o: Set
  y: Set
  g: Set
  b: Set
  v: Set
} = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6 }
}

type Color = 'r' | 'o' | 'y' | 'g' | 'b' | 'v'
type Set = { r: number, o: number, y: number, g: number, b: number, v: number }

export function part1(input: string) {
  const row = lines(input)[0].split('') as Color[];
  let sum = 0;
  let last: Color = 'r'
  row.forEach(v => {
    sum += distances[last][v]
    last = v
  });
  return sum
}

export function part2(input: string) {
  const row = lines(input)[0].split('') as Color[];
  const count = row.reduce((c, v) => {
    c[v]++;
    return c
  }, { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 } as Set)
  const colors = "roygbv".split('') as Color[]
  let sum = 0
  let c: Color = 'r'
  let i = 0
  let d: { c: Color, d: number }
  while (i < colors.length) {
    d = colors.reduce((o, x) =>
      distances[c][x] > o.d && count[x] > 0
        ? ({ c: x, d: distances[c][x] })
        : o
      , { c: 'y', d: 0 } as { c: Color, d: number }
    )

    if (d.c === c) {
      sum += count[c] * d.d
      count[c] = 0
      i++
      continue
    }
    c = d.c
    sum += d.d
    count[c]--
  }
  return sum;
}


