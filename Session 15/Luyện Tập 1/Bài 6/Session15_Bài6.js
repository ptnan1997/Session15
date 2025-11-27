// Bài 6: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. Nhập phần tử số nguyên và tìm xem số đó có nằm trong mảng số nguyên không? Nếu có thuộc mảng số nguyên thì in ra "Number X is in the array" còn lại in ra "Number X is not in the array".

let numberArr = [1,54,3,67,28,6,23,54,89,37]
console.log(numberArr);

let numInput = Number(prompt("Please input your number to find it inside Array:"));

 let checkIn = numberArr.includes(numInput);
 console.log(checkIn);
if ( checkIn === true){
    console.log(`Number ${numInput} is in the array`)
} else {
    console.log(`Number ${numInput} is not in the array`)
}