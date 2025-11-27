// Bài 2: Viết một chương trình khai báo một mảng ký tự. In ra số “ký tự số” trong mảng.
let arr = ["a",4,"s","g",5,3,87,"g","n","d",7];
let numArr = []
for (let i = 0; i <= arr.length-1; i++){
    if (typeof(arr[i])=== "number"){
        numArr.push(arr[i]);
    }
}
console.log(numArr);
