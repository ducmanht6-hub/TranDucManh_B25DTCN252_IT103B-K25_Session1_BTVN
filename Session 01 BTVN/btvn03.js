let oldBook = prompt("Nhập số lượng sách cũ:");
let newBook = prompt("Nhập số lượng sách mới nhập:");

oldBook = Number(oldBook);
newBook = Number(newBook);

let total = oldBook + newBook;

console.log("Tổng số sách hiện tại là " + total);