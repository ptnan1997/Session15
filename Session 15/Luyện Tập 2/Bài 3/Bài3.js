// Bài 3: Viết một chương trình để đếm số ký tự trong một chuỗi.
let input = "dfjewifjsjdfjewijfiwjfwefjiwe dfjwioj  jfwf345562784ewf2v384u";

let inputArr = input.replace(/\s+/g, '').split("");

console.log(inputArr)

console.log(`Tổng số ký tự trong chuỗi là :${inputArr.length}`)