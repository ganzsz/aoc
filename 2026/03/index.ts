import { grid, lines } from '../utils.ts';

export function part1(input: string) {
  const hek = grid(input)
  let sum = 0;

  const findMes: { x1: number, x2: number, y: number }[] = []

  hek.forEach((row, ri) => {
    row.forEach((tl, tli) => {
      if (tl === '#') {
        row.slice(tli + 1).forEach((tr, tti) => {
          const tri = tti + tli + 1
          if (tr === '#') {
            const found = findMes.find(fm => fm.x1 == tli && fm.x2 == tri && (fm.x2 - fm.x1) == (ri - fm.y))
            if (found) {
              sum++
              // console.log(`row ${ri}`, sum, found)
            }
            findMes.push({ x1: tli, x2: tri, y: ri })
          }
        })
      }
    })
  });
  return sum;
}

export function part2(input: string) {
  return undefined;
}