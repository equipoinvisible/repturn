# repturn

[Español](README.es.md)

Find full reps in an angle sequence, suppress jitter and reset on tracking gaps.

## Run locally

Run from this directory with Node.js 24. No dependencies.

```sh
node example.mjs
npm test
```

## Example

```js
import { repTurns } from './index.mjs';

const input = {
  "angles": [
    170,
    120,
    80,
    78,
    84,
    160,
    80,
    170
  ],
  "low": 90,
  "high": 160
};
console.log(repTurns(input));
```

Expected result

```json
[
  {
    "start": 0,
    "bottom": 3,
    "end": 5
  },
  {
    "start": 5,
    "bottom": 6,
    "end": 7
  }
]
```

## Contract and limits

Supply degrees from 0 to 180, or null on tracking loss. Each cycle goes high, low, high. Zero-based indices. No pose estimation.

The function is synchronous. Invalid cases in [test.mjs](test.mjs) throw RangeError.

## Verification

8 tests. The suite requires 100% line, branch and function coverage for index.mjs. Coverage cannot guarantee correctness for every possible input.

Checks include

- Bounce and deepest point
- Gap mid-cycle
- No input samples

[MIT](LICENSE)
