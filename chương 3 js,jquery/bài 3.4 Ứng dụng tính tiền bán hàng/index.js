
// Lấy tất cả checkbox chọn mua
let checkboxes = document.querySelectorAll(".choose");

// Lấy tất cả ô nhập số lượng
let quantities = document.querySelectorAll(".quantity");


// CÂU A: Chọn sản phẩm và cho phép nhập số lượng

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", function() {

        // Lấy ID của ô nhập số lượng tương ứng
        let target = document.getElementById(
            this.getAttribute("data-target")
        );

        // Nếu checkbox được tích thì cho nhập số lượng
        if (this.checked) {
            target.disabled = false;
            target.focus();
        } else {
            target.disabled = true;
            target.value = "";
        }

    });

});


// CÂU B: Tính tổng tiền

document.getElementById("ok-btn").addEventListener("click", function() {

    let total = 0;
    let valid = true;

    // Duyệt qua từng sản phẩm
    for (let i = 0; i < checkboxes.length; i++) {

        if (checkboxes[i].checked) {

            // Lấy dòng sản phẩm hiện tại
            let row = checkboxes[i].closest("tr");

            // Lấy số lượng có
            let stock = Number(row.cells[2].querySelector("input").value);

            // Lấy số lượng mua
            let quantity = Number(quantities[i].value);

            // Lấy đơn giá
            let price = Number(
                row.cells[4].querySelector("input").value.replace("$", "")
            );

            // Kiểm tra số lượng mua
            if (
                quantities[i].value === "" ||
                quantity <= 0 ||
                !Number.isInteger(quantity) ||
                quantity > stock
            ) {
                document.getElementById("message").textContent =
                    "Số lượng mua không hợp lệ! Vui lòng kiểm tra lại.";

                valid = false;
                break;
            }

            // Cộng tiền sản phẩm
            total += quantity * price;
        }
    }

    // Nếu dữ liệu không hợp lệ thì dừng
    if (!valid) {
        document.getElementById("total").textContent = "0 $";
        return;
    }

    // Kiểm tra checkbox VAT
    if (document.getElementById("vat").checked) {
        total = total * 1.1;
    }

    // Hiển thị tổng tiền
    document.getElementById("total").textContent =
        total.toFixed(2) + " $";

    document.getElementById("message").textContent =
        "Tính tiền thành công!";

});


// CÂU C: Nhập lại dữ liệu ban đầu

document.getElementById("reset-btn").addEventListener("click", function() {

    // Bỏ chọn tất cả checkbox
    checkboxes.forEach(function(checkbox) {
        checkbox.checked = false;
    });

    // Xóa số lượng mua và khóa các ô nhập
    quantities.forEach(function(input) {
        input.value = "";
        input.disabled = true;
    });

    // Bỏ chọn VAT
    document.getElementById("vat").checked = false;

    // Đưa tổng tiền về 0
    document.getElementById("total").textContent = "0 $";

    // Xóa thông báo
    document.getElementById("message").textContent = "";

});


// CÂU D: In trang web

document.getElementById("print-btn").addEventListener("click", function() {

    window.print();

});
