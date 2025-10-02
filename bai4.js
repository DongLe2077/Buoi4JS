let a = Number(prompt("Nhập số a:"));
let b = Number(prompt("Nhập số b:"));
let toanTu = prompt("Nhập toán tử (+, -, *, /):");
let ketQua;

switch (toanTu) {
  case "+":
    ketQua = a + b;
    break;
  case "-":
    ketQua = a - b;
    break;
  case "*":
    ketQua = a * b;
    break;
  case "/":
    if (b === 0) {
      ketQua = "Không chia được cho 0";
    } else {
      ketQua = a / b;
    }
    break;
  default:
    ketQua = "Toán tử không hợp lệ";
}
console.log("Kết quả:", ketQua);
