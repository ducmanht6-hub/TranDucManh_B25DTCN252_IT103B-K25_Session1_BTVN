let bookName = prompt("Nhập tên sách:");
let yearPublish = prompt("Nhập năm xuất bản của sách:");
let yearCurrent = prompt("Nhập năm hiện tại:");

yearPublish = Number(yearPublish);
yearCurrent = Number(yearCurrent);

let bookAge = yearCurrent - yearPublish;

console.log("Sách: " + bookName);
console.log("Năm xuất bản: " + yearPublish);
console.log("Tuổi của sách: " + bookAge + " năm");