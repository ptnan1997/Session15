// Bài 4: Viết một chương trình nhập vào 2 chuỗi, sau đó kiểm tra xem hai chuỗi có giống nhau hay không.
// Nhập 2 chuỗi từ người dùng
let chuoi1 = prompt("Nhập chuỗi thứ nhất:");
let chuoi2 = prompt("Nhập chuỗi thứ hai:");

// Kiểm tra bằng toán tử ===
let giongNhau = (chuoi1 === chuoi2);

// Hiển thị kết quả
console.log("Chuỗi 1:", `"${chuoi1}"`);
console.log("Chuỗi 2:", `"${chuoi2}"`);
console.log("Hai chuỗi giống nhau?", giongNhau);

if (giongNhau) {
    alert("Hai chuỗi HOÀN TOÀN GIỐNG NHAU!");
} else {
    alert("Hai chuỗi KHÁC NHAU!");
}