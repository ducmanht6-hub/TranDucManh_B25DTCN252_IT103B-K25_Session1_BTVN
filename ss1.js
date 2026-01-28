let bookName = prompt("Nhập tên sách:");
let authorName = prompt("Nhập tên tác giả:");
let realeaseDate = prompt("Nhập năm xuất bản:");
let bookPrice = prompt("Nhập giá tiền một cuốn:");
let bookAmount = prompt("Nhập số lượng nhập kho:");

bookName = bookName.trim().toUpperCase();
authorName = authorName.toUpperCase();

realeaseDate = Number(realeaseDate);
bookPrice = Number(bookPrice);
bookAmount = Number(bookAmount);

let authorId = authorName.slice(0, 3);

let rdNumber = Math.floor(Math.random() * 1000) + 1;

let bookId = `${authorId}${realeaseDate}-${rdNumber}`;

let yearNow = 2026;
let bookAge = yearNow - realeaseDate;

let totalPrice = bookPrice * bookAmount;

let shelfNumber = Math.floor(Math.random() * 10) + 1;

console.log(`
--- PHIẾU NHẬP KHO ---
Mã sách: ${bookId}
Tên sách: ${bookName}
Tác giả: ${authorName}
Năm xuất bản: ${realeaseDate}
Tuổi sách: ${bookAge} năm
Tổng giá trị: ${totalPrice} VNĐ
Ngăn kệ gợi ý: Kệ số ${shelfNumber}
`);
