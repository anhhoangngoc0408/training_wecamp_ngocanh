function canFinish(speed, piles,h) {

    let hours = 0;

    for (let i in piles) {

        hours += Math.ceil(piles[i] / speed);
    }

    return hours <= target;
}
function minEatingSpeed(piles, h) {

    let lo = 1;
    let hi = Math.max(...piles);

    while (lo < hi) {

        const mid = Math.floor((lo + hi) / 2);

        if (canFinish(mid, piles, h)) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    return lo;
}