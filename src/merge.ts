export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let index1 = collection_1.length - 1;
  let index2 = 0;
  let index3 = 0;

  while (
    index1 >= 0 ||
    index2 < collection_2.length ||
    index3 < collection_3.length
  ) {
    const value1 = index1 >= 0 ? collection_1[index1] : Number.POSITIVE_INFINITY;
    const value2 =
      index2 < collection_2.length ? collection_2[index2] : Number.POSITIVE_INFINITY;
    const value3 =
      index3 < collection_3.length ? collection_3[index3] : Number.POSITIVE_INFINITY;

    if (value1 <= value2 && value1 <= value3) {
      result.push(value1);
      index1 -= 1;
      continue;
    }

    if (value2 <= value1 && value2 <= value3) {
      result.push(value2);
      index2 += 1;
      continue;
    }

    result.push(value3);
    index3 += 1;
  }

  return result;
}
