// Bài 3: Viết chương trình khởi tạo nhập vào một mảng số nguyên. Hiển hiện giá trị lớn nhất trong mảng đó và giá trị trung bình của các phần tử trong mảng.
let str = prompt("Hãy nhập vào một mảng số nguyên gồm 10 phần tử khác nhau");
let integerArr = str.split(",");
console.log(integerArr)
let max = integerArr[0];
let sum = 0;
let ave;
for (let i = 0 ; i <= integerArr.length-1; i++){
    if ( max < integerArr[i]){
        max = integerArr[i];
    }
    sum = sum + Number(integerArr[i]);
    ave = sum / (integerArr.length);
} 
console.log(`Giá trị lớn nhất là ${max}`);
console.log(`Giá trị trung bình là ${ave}`);
