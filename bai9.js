let nhapTuoi = Number(prompt("Nhập tuổi: "));
let vaiTro = prompt("Nhập vai trò admin/user/guest");

if (vaiTro === "admin" || (vaiTro === "user" && nhapTuoi >= 18)) {
  console.log("Được truy cập");
} else {
  console.log("Không được truy cập");
}
