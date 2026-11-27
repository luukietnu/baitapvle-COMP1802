function calculateInterest() {

    // Lấy dữ liệu người dùng nhập
    let money = Number(document.getElementById("money").value);
    let interest = Number(document.getElementById("interest").value);
    let years = Number(document.getElementById("years").value);

    // Kiểm tra dữ liệu đầu vào
    if (
        document.getElementById("money").value === "" ||
        document.getElementById("interest").value === "" ||
        document.getElementById("years").value === "" ||
        money <= 0 || interest < 0 || years < 0
    ) {
        document.getElementById("result").innerHTML =
            "Vui lòng nhập dữ liệu hợp lệ!";
        return;
    }

    // Tính tiền lãi mỗi năm
    let yearlyInterest = money * interest / 100;

    // Tính tổng tiền gốc và lãi sau n năm
    let total = money + years * yearlyInterest;

    // Hiển thị kết quả
    document.getElementById("result").innerHTML =
        "Tiền gốc: " + money + " triệu đồng<br>" +
        "Tiền lãi mỗi năm: " + yearlyInterest + " triệu đồng<br>" +
        "Thời gian: " + years + " năm<br>" +
        "<strong>Tổng tiền phải trả: " + total +
        " triệu đồng</strong>";
}
