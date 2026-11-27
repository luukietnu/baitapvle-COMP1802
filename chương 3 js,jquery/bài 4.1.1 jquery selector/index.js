$(document).ready(function() {

    // CÂU 1: Ẩn hiện các block

    $("#hide-btn").click(function() {
        $("#demo-block").hide();
    });

    $("#show-btn").click(function() {
        $("#demo-block").show();
    });

    $("#toggle-btn").click(function() {
        $("#demo-block").toggle();
    });


    // CÂU 2: Tìm checkbox đang được chọn

    $("#check-btn").click(function() {
        let result = [];

        $("input[type='checkbox']:checked").each(function() {
            result.push($(this).val());
        });

        if (result.length > 0) {
            $("#check-result").text("Bạn đã chọn: " + result.join(", "));
        } else {
            $("#check-result").text("Bạn chưa chọn mục nào!");
        }
    });


    // CÂU 3: Tìm tất cả option của select country

    $("#country-btn").click(function() {
        let result = [];

        $("#country option").each(function() {
            result.push($(this).text());
        });

        $("#country-result").text("Các quốc gia: " + result.join(", "));
    });


    // CÂU 4: Tìm các thẻ img trong div menu

    $("#img-btn").click(function() {
        $("#menu img").css({
            "width": "200px",
            "border": "3px solid #2563eb"
        });

        let count = $("#menu img").length;

        $("#img-result").text("Đã tìm thấy " + count + " hình ảnh.");
    });


    // CÂU 5: Kiểm tra input chưa nhập dữ liệu và gắn class error

    $("#validate-btn").click(function() {

        $("input[type='text']").removeClass("error");

        $("input[type='text']").filter(function() {
            return $(this).val().trim() === "";
        }).addClass("error");

        let count = $("input[type='text'].error").length;

        if (count > 0) {
            $("#validate-result").text("Có " + count + " ô chưa nhập dữ liệu!");
        } else {
            $("#validate-result").text("Dữ liệu hợp lệ!");
        }
    });


    // CÂU 6a: Thay đổi màu nền các hàng của bảng

    $("table tr").css("background-color", "#eff6ff");

    $("table tr").hover(
        function() {
            $(this).css("background-color", "#bfdbfe");
        },
        function() {
            $(this).css("background-color", "#eff6ff");
        }
    );


    // CÂU 6b: Ảnh nền và đường kẻ cho các vùng

    $(".region").css({
        "background-image": "url('https://placehold.co/600x100/e0f2fe/2563eb')",
        "border": "2px solid #2563eb"
    });


    // CÂU 6c: Thay đổi nội dung thông báo

    $("#message-btn").click(function() {
        $("#message").text("Thông báo đã được cập nhật bằng jQuery!");
    });

});
