function solution(A, K) {

    if (A.length === 0) {
        return A
    }

    K = K % A.length

    for (let i = 0; i < K; i++) {

        let last = A.pop()

        A.unshift(last)
    }

    return A
}