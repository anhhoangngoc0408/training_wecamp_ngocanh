# BigO Cơ Bản

BigO dùng để đo độ nhanh/chậm của thuật toán khi input tăng lên.

Không quan tâm máy mạnh yếu.
Chỉ quan tâm:

- input tăng
- thuật toán scale ra sao

---

# O(1)

Thời gian cố định.

Input có tăng cỡ nào cũng chạy gần như y chang.

## Ví dụ

```js
function getFirst(arr){
    return arr[0];
}
```

Dù mảng 10 phần tử hay 1 triệu phần tử:
vẫn chỉ lấy đúng 1 lần.

=> O(1)

---

# O(n)

Input tăng bao nhiêu thì chạy tăng bấy nhiêu.

## Ví dụ

```js
function printAll(arr){

    for(let i = 0; i < arr.length; i++){
        console.log(arr[i]);
    }
}
```

- 10 phần tử → lặp 10 lần
- 100 phần tử → lặp 100 lần

=> O(n)

---

# O(log n)

Mỗi lần loại bỏ một nửa.

Hay gặp trong Binary Search.

## Ví dụ

Tìm số 7 trong mảng đã sort:

```txt
[1,2,3,4,5,6,7,8,9]
```

- nhìn giữa
- nếu nhỏ hơn → bỏ nửa trái
- lớn hơn → bỏ nửa phải

Mỗi lần cắt 1 nửa.

=> O(log n)

---

# O(n log n)

Thường gặp ở sorting tốt.

Ví dụ:

- Merge Sort
- Quick Sort

## Ý tưởng

- chia nhỏ
- xử lý từng phần
- gộp lại

---

# O(n²)

Loop lồng nhau.

## Ví dụ

```js
for(let i = 0; i < n; i++){

    for(let j = 0; j < n; j++){
        console.log(i,j);
    }
}
```

Nếu:

- n = 10 → 100 lần
- n = 100 → 10000 lần

=> O(n²)

---

# O(2^n)

Brute force kiểu thử mọi khả năng.

Hay gặp:

- backtracking
- recursion

## Ví dụ

Sinh mọi tập con.

```txt
[1,2,3]
```

Các khả năng:

```txt
[]
[1]
[2]
[3]
[1,2]
[1,3]
[2,3]
[1,2,3]
```

=> tăng vô cùng nhanh.

---

# Thứ tự từ nhanh tới chậm

```txt
O(1)
O(log n)
O(n)
O(n log n)
O(n²)
O(2^n)
O(n!)
```

---

# Bài toán ví dụ

## 1. Tìm số lớn nhất trong mảng

```js
function maxNum(arr){

    let max = arr[0];

    for(let i = 1; i < arr.length; i++){

        if(arr[i] > max){
            max = arr[i];
        }
    }

    return max;
}
```

=> O(n)

---

## 2. Binary Search

```js
function binarySearch(arr,target){

    let left = 0;
    let right = arr.length - 1;

    while(left <= right){

        let mid = Math.floor((left + right)/2);

        if(arr[mid] === target){
            return mid;
        }

        if(arr[mid] < target){
            left = mid + 1;
        }else{
            right = mid - 1;
        }
    }

    return -1;
}
```

Mỗi lần bỏ nửa mảng.

=> O(log n)

---

## 3. Bubble Sort

```js
function bubbleSort(arr){

    for(let i = 0; i < arr.length; i++){

        for(let j = 0; j < arr.length - 1; j++){

            if(arr[j] > arr[j+1]){

                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }

    return arr;
}
```

Loop lồng nhau.

=> O(n²)

---


```js
for(...)
```

=> thường O(n)

---

## Loop lồng nhau

```js
for(...)
    for(...)
```

=> thường O(n²)

---

## Mỗi lần chia đôi

```js
mid = ...
```

=> thường O(log n)

---

## Duyệt mảng + Binary Search

=> O(n log n)
