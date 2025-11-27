// Bài 2: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử khác nhau. Chương trình hiển thị ra được phần tử có giá trị lớn nhất trong mảng và vị trí của phần tử đó.

let str = prompt("Hãy nhập vào một mảng số nguyên gồm 10 phần tử khác nhau");
let integerArr = str.split(",").map(Number);
console.log(integerArr)
let max = integerArr[0];
for (let i = 0 ; i <= integerArr.length-1; i++){
    if ( max < integerArr[i]){
        max = integerArr[i];
    }
} console.log(`Giá trị lớn nhất là ${max}`);
