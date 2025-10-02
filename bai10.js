let nhietDo = parseFloat(prompt("Nhập giá trị nhiệt độ:"));
let nhapDonVi = prompt("Nhập đơn vị (celsius/fahrenheit):").toLowerCase();

switch (nhapDonVi) {
    case "celsius":
        if (nhietDo > -273) {   
            let fahrenheit = (nhietDo * 9 / 5) + 32;
            console.log(fahrenheit + " Fahrenheit");
        } else {
            console.log("Giá trị không hợp lệ! (Celsius phải > -273)");
        }
        break;

    case "fahrenheit":
        if (value > -459.67) {  
            let celsius = (value - 32) * 5 / 9;
            console.log(celsius  + "Celsius");
        } else {
            console.log("Giá trị không hợp lệ! (Fahrenheit phải > -459.67)");
        }
        break;

    default:
        console.log("Đơn vị không hợp lệ! Vui lòng nhập 'celsius' hoặc 'fahrenheit'.");
}
