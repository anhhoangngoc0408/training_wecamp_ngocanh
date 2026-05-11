# Bubble Sort

Bubble Sort là thuật toán sort cơ bản.

Ý tưởng:

- so sánh 2 phần tử cạnh nhau
- nếu sai thứ tự thì đổi chỗ
- sau mỗi vòng lặp, số lớn nhất sẽ "nổi lên cuối"

Giống bong bóng nổi lên mặt nước.

---

# Ví dụ

```txt
[5,3,8,4]
```

## Vòng 1

```txt
5 3 -> đổi
[3,5,8,4]

5 8 -> đúng
[3,5,8,4]

8 4 -> đổi
[3,5,4,8]
```

Số lớn nhất `8` đã nằm cuối.

---

## Vòng 2

```txt
3 5 -> đúng

5 4 -> đổi
[3,4,5,8]
```

---

## Vòng 3

```txt
3 4 -> đúng
```

Done.

---

# Code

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

---

# BigO

## Worst Case

```txt
O(n²)
```

Vì:

- có loop ngoài
- loop trong

nên:

```txt
n * n
```

=> O(n²)

---

# Tại sao chậm

Ví dụ:

```txt
1000 phần tử
```

Thì có thể phải so sánh gần:

```txt
1000 * 1000
```

=> khoảng 1 triệu lần.

---

# Optimization

Có thể giảm số lần loop.

Vì sau mỗi vòng:

- phần tử lớn nhất đã nằm cuối
- không cần check lại đoạn cuối nữa

---

# Code tối ưu hơn

```js
function bubbleSort(arr){

    for(let i = 0; i < arr.length; i++){

        for(let j = 0; j < arr.length - i - 1; j++){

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

---

# Ví dụ bài toán

## Sort điểm tăng dần

```js
let scores = [7,2,9,1];

console.log(bubbleSort(scores));
```

Output:

```txt
[1,2,7,9]
```

---

# Khi nào dùng

Bubble Sort chủ yếu để:

- học thuật toán
- hiểu cách sorting hoạt động

Thực tế ít dùng vì chậm.

---

# So sánh nhanh

| Thuật toán | BigO |
|---|---|
| Bubble Sort | O(n²) |
| Merge Sort | O(n log n) |
| Quick Sort | O(n log n) |

---

# Dấu hiệu nhận ra Bubble Sort

Hay có:

```js
arr[j] > arr[j+1]
```

và swap liên tục.