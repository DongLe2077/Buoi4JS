let nhietDo = Number(prompt("Nhập nhiệt độ: "));
let mua = prompt("Trời có mưa không? (true/false): ") === "true";

let hoatDong;
if (mua) {
  hoatDong = "Ở nhà";
} else if (nhietDo > 25) {
  hoatDong = "Đi chơi";
} else {
  hoatDong = "Hoạt động khác";
}
console.log(hoatDong);
