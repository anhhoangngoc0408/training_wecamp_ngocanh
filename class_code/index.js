function findRange(arr,target,idx){
    let start=idx
    let end=idx
    while (start>0 && arr[start-1]===target) start--;
    while (end<arr.length-1&&arr[end+1]===target) end++;
    return [start,end]
}
function searchRange(arr,target){
    let left =arr[0]
    let right=arr[-1]
    while (left<=right){
        const mid=Math.floor((left+right)/2)
        if (arr[mid]===target){
            return findRange(arr,target,mid)
        }
        else if (arr[mid]<target){
            left=mid+1
        }
        else{
            right=mid-1
        }
    }
}