# TypeScript Merge Function

This repository contains a TypeScript implementation of the following requirement:

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

The function returns a single array sorted in ascending order.

## Problem Statement

Given 3 integer collections:

- `collection_1` is already sorted from max to min
- `collection_2` is already sorted from min to max
- `collection_3` is already sorted from min to max

Implement `merge(...)` so that:

- the result is sorted in ascending order
- no built-in sort function is used

Note:

- TypeScript uses `number[]` instead of `int[]`

## Solution Overview

The implementation is in [src/merge.ts](/Users/tanats/Desktop/nakdev-new/test-pre-interview-14/src/merge.ts).

This solution does not concatenate all arrays and sort afterward.

Instead, it uses a linear merge strategy:

1. Read `collection_1` from the end, because it is stored in descending order.
2. Read `collection_2` from the beginning.
3. Read `collection_3` from the beginning.
4. Compare the current value from each collection.
5. Push the smallest value into the result array.
6. Continue until all values are consumed.

Because of this approach:

- no `sort()` is used
- time complexity is `O(n)`
- extra space complexity is `O(n)` for the output array

Where `n` is the total number of elements across all 3 collections.

## Project Structure

```text
.
├── src
│   ├── index.ts
│   └── merge.ts
├── test
│   └── merge.test.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup

Install dependencies:

```bash
npm install
```

## Run The Code

Build the TypeScript project:

```bash
npm run build
```

Run the sample program:

```bash
npm start
```

## Run Unit Tests

```bash
npm test
```

## How To Verify The Solution Matches The Requirement

Use these checks:

1. Build succeeds:

```bash
npm run build
```

2. Unit tests pass:

```bash
npm test
```

Expected result:

```text
Test Files  1 passed (1)
Tests       8 passed (8)
```

3. Sample execution returns values in ascending order:

```bash
npm start
```

Expected sample output:

```text
Merged result: [
   0, 1, 2, 3,  4,  5,
   6, 7, 8, 9, 10, 11,
  12
]
```

## Test Coverage

Unit tests are in [test/merge.test.ts](/Users/tanats/Desktop/nakdev-new/test-pre-interview-14/test/merge.test.ts).

The test suite covers:

- normal merge behavior
- duplicate values
- empty arrays
- negative numbers and zero
- uneven input lengths
- all values equal
- interleaved values across all 3 collections
- input arrays are not mutated

## Example Input

```ts
const collection_1 = [9, 7, 5, 3, 1];
const collection_2 = [0, 2, 4, 6, 8];
const collection_3 = [10, 11, 12];
```

## Example Output

```ts
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
```

## Summary

This project satisfies the interview requirement because it:

- implements the requested `merge(...)` function
- returns ascending output
- does not use any sort function
- includes unit tests
- provides clear setup and execution steps
