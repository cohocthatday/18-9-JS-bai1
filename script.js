let a = 2;
let b = 3;

let tong = "Tổng: " + (a + b);
let hieu = "Hiệu: " + (a - b);
let tich = "Tích: " + (a * b);
let thuong = "Thương: " + (a / b);
let phanDu = "Phần dư: " + (a % b);

document.getElementById("tong").textContent = tong;
document.getElementById("hieu").textContent = hieu;
document.getElementById("tich").textContent = tich;
document.getElementById("thuong").textContent = thuong;
document.getElementById("phandu").textContent = phanDu;
