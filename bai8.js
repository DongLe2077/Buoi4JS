let ngay = Number(prompt("Nhập số từ 1-7 đại diện cho ngày trong tuần:"));
let tenNgay;
switch (ngay) {
  case 1:
    tenNgay = "Thứ hai";
    break;
  case 2:
    tenNgay = "Thứ ba";
    break;
  case 3:
    tenNgay = "Thứ tư";
    break;
  case 4:
    tenNgay = "Thứ năm";
    break;
  case 5:
    tenNgay = "Thứ sáu";
    break;
  case 6:
  case 7:
    tenNgay = "Nghỉ ngơi";
    break;
  default:
    tenNgay = "Giá trị không hợp lệ";
}
console.log(tenNgay);
