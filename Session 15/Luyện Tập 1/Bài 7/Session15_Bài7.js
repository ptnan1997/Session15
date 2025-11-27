// Bài 7: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. Chương trình sắp xếp mảng theo thứ tự giảm dần và hiển thị ra mảng đã được sắp xếp.
let arr = [12,54,23,87,54,26,15,87,34,65];
console.log(arr);
// Sắp xếp giảm dần
let sortArr = arr.sort((a,b)=>b -a)
console.log (sortArr);