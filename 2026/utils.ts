/** Split input into lines (no trailing empty line). */
export const lines = (input: string): string[] => input.split('\n');

/** Split into lines of numbers */
export const linesAsNumbers = (input: string) => lines(input).map(n => Number(n));

/** Split input into blocks separated by blank lines. */
export const blocks = (input: string): string[] => input.split('\n\n');

/** All integers (including negatives) found in a string. */
export const ints = (s: string): number[] => (s.match(/-?\d+/g) ?? []).map(Number);

/** Input as a 2D character grid. */
export const grid = (input: string): string[][] => lines(input).map((l) => [...l]);

export const sum = (xs: number[]): number => xs.reduce((a, b) => a + b, 0);
export const product = (xs: number[]): number => xs.reduce((a, b) => a * b, 1);
