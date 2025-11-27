// Bài 1: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. Chương trình thực hiện tính và hiển thị xem có bao nhiêu số nguyên lớn hơn hoặc bằng 10.
let arr = [12,24,25,34,23,6,2,34,3,2];
let count = 0;
for (let i = 0; i <= arr.length-1; i++){
    if (arr[i] >= 10){
        count = count + 1;
    }
} console.log(`Tổng số nguyên lớn hơn hoặc bằng 10 là: ${count}`)
