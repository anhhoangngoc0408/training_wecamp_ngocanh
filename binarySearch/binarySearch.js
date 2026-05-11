// you can write to stdout for debugging purposes, e.g.
// console.log('this is a debug message');

function solution(K, M, A) {
    // Implement your solution here
    let left=Math.max(...A)
    let right=A.reduce((sum,num)=> sum+num,0)
    let answer=right;
    while (left <=right){
        let mid=Math.floor((left+right)/2)
        if (canDivide(A,K,mid)){
            answer=mid
            right=mid-1
        
        }
        else {
            left = mid+1
        }
    }
    return answer
}
function canDivide (A, K, maxSum){
    let blockCount=1
    let currentSum=0
    for (let num of A){
        if (currentSum+num>maxSum){
            blockCount++
            currentSum=num
            if (blockCount>K){
            return false
        }
        }
        else {
            currentSum+=num;
        }
    }
    return true
}