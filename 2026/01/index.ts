import { lines, linesAsNumbers, product } from '../utils.ts';

type Count = { id: number, count: number }

export function part1(input: string) {
  const rows = linesAsNumbers(input);

  const counts: Count[] = []

  rows.forEach(r => addCount(counts, r))

  const sortedCounts = counts.sort((a, b) => b.count - a.count)
  const topThree = sortedCounts.slice(0, 3)
  return product(topThree.map(c => c.id))
}

export function part2(input: string) {
  return undefined;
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