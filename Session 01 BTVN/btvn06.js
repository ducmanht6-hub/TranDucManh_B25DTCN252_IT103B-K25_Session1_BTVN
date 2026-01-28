let bookName = prompt("Nhập tên sách:");
let number = prompt("Nhập số thứ tự của sách trong thư viện:");

let nameOrg = bookName;

let titleName = bookName.trim().toUpperCase();

let bookCode = "LIB- " + titleName + " - " + number;

console.log("Tên sách gốc: " + nameOrg);
console.log("Mã sách sau chuẩn hóa: " + bookCode);