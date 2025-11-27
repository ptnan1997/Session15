// Viết chương trình đếm số nguyên âm trong một chuỗi.

let numberStr =(prompt("Hãy nhập dãy số nguyên (Lưu ý các số cách nhau bằng khoảng trắng)"));

let numberArr = numberStr.split(" ");
let count = 0;
let soNguyenAmList = [];
for (let i = 0 ; i <= numberArr.length-1 ; i++){
    if (Number(numberArr[i]) < 0 ){
        count= count + 1;
        soNguyenAmList.push(numberArr[i]);
    }
}
console.log("Chuỗi đã nhập:",numberArr);
console.log("Các số nguyên âm tìm được:", soNguyenAmList);
console.log("Số lượng số nguyên âm:", count);
