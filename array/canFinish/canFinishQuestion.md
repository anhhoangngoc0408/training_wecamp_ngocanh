# Koko Eating Bananas

## Problem

:contentReference[oaicite:0]{index=0}

Koko loves to eat bananas. There are `n` piles of bananas, where the `i-th` pile has `piles[i]` bananas.

The guards have gone and will come back in `h` hours.

Koko can decide her eating speed `k` (bananas per hour).

Each hour, she chooses one pile of bananas and eats up to `k` bananas from that pile.

- If the pile has fewer than `k` bananas, she eats all of them instead.
- She cannot eat from more than one pile in the same hour.

Return the minimum integer `k` such that she can eat all the bananas within `h` hours.

---

## Example 1

```js
Input: piles = [3,6,7,11], h = 8
Output: 4
```

---

## Example 2

```js
Input: piles = [30,11,23,4,20], h = 5
Output: 30
```

---

## Example 3

```js
Input: piles = [30,11,23,4,20], h = 6
Output: 23
```

---

## Constraints

```txt
1 <= piles.length <= 10^4
piles.length <= h <= 10^9
1 <= piles[i] <= 10^9
```