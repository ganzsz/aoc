import { rmSync } from 'node:fs';
import { lines, linesAsNumbers, product } from '../utils.ts';

type Count = { id: number, count: number }

export function part1(input: string) {
  return result(input)
}

export function part2(input: string) {
  return result(input, true)
}

const addCount = (counts: Count[], id: number) => {
  const exist = counts.find(c => c.id === id);
  if (exist) {
    exist.count++
    return
  } else {
    counts.push({ count: 1, id: id })
  }
}
function result(input: string, invert: boolean = false) {
  const rows = linesAsNumbers(input);

  const counts: Count[] = []

  rows.forEach(r => addCount(counts, r))

  const sortedCounts = counts.sort((a, b) => invert ? a.count - b.count : b.count - a.count)
  const topThree = sortedCounts.slice(0, 3)
  return product(topThree.map(c => c.id))
}