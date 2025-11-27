let inputValue = prompt("Nhập vào chuỗi bất kỳ");
// Convert string to array
let result = inputValue.split("");

let reverseResult = [];
for (let i = result.length -1 ; i >=0; i --){
    console.log(result[i]);
    reverseResult.push(result[i]);
}
