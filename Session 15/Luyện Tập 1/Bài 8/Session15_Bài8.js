//Viết chương trình khởi tạo nhập vào 2 mảng số nguyên gồm 10 phần tử, gọi là mảng a và b. Mảng c là một mảng được khai báo gồm 20 phần tử số nguyên. Chương trình sẽ lưu các phần tử được nối từ hai mảng b và a vào mảng c. Hiển thị mảng c.
let a = [1,2,3,4,5,6,7,8,9,10];
console.log(a);
let b = [-5,-4,-3,-2,-1,0,11,12,13,14];
console.log(b);
let c= b.concat(a);
console.log(c);
// let joinArr = (b.join(",") + a.join(","));

// let c = joinArr.split(",").map(Number);
// console.log(c);

