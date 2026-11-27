// Tạo bàn cờ 10 hàng, 10 cột

for (let i = 0; i < 10; i++) {

    // Tạo một hàng
    let row = $("<div>").addClass("row");

    for (let j = 0; j < 10; j++) {

        // Tạo một ô cờ
        let cell = $("<div>").addClass("cell");

        // Thêm ô vào hàng
        row.append(cell);
    }

    // Thêm hàng vào bàn cờ
    $("#board").append(row);
}


// Biến lưu lượt đánh hiện tại
let currentPlayer = "X";


// Xử lý khi nhấn vào ô cờ
$(".cell").click(function() {

    // Chỉ đánh nếu ô đang trống
    if ($(this).text() === "") {

        // Đưa X hoặc O vào ô
        $(this).text(currentPlayer);

        // Thêm class để đổi màu
        $(this).addClass(currentPlayer.toLowerCase());

        // Đổi lượt đánh
        if (currentPlayer === "X") {
            currentPlayer = "O";
        } else {
            currentPlayer = "X";
        }

    }

});


// Nút Hide: Ẩn bàn cờ
$("#hide").click(function() {

    $("#board").hide(500);

});


// Nút Show: Hiện bàn cờ
$("#show").click(function() {

    $("#board").show(500);

});


// Nút Toggle: Chuyển đổi ẩn và hiện
$("#toggle").click(function() {

    $("#board").toggle(500);

});
