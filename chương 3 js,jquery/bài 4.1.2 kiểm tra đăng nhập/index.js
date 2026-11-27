$(document).ready(function() {

    // Thông tin tài khoản đăng nhập
    let correctUsername = "admin";
    let correctPassword = "admin";

    // Kiểm tra khi nhấn nút Login hoặc Logout
    $("#login-btn").click(function() {

        // Kiểm tra nút hiện tại
        if ($(this).text() === "Login") {

            // Lấy dữ liệu người dùng nhập
            let username = $("#username").val().trim();
            let password = $("#password").val().trim();

            // Kiểm tra nếu chưa nhập đầy đủ
            if (username === "" || password === "") {

                $("#message")
                    .text("Vui lòng nhập đầy đủ username và password!")
                    .removeClass("success")
                    .addClass("error");

            }

            // Kiểm tra thông tin đăng nhập
            else if (
                username === correctUsername &&
                password === correctPassword
            ) {

                // Hiển thị thông báo thành công
                $("#message")
                    .text("Chúc mừng, bạn đã đăng nhập thành công!")
                    .removeClass("error")
                    .addClass("success");

                // Ẩn các ô nhập liệu
                $(".login-input").hide();

                // Đổi nút Login thành Logout
                $(this).text("Logout");

            }

            // Nếu username hoặc password không đúng
            else {

                $("#message")
                    .text("Sai thông tin đăng nhập!")
                    .removeClass("success")
                    .addClass("error");

            }

        }

        // Xử lý khi nhấn Logout
        else {

            // Hiện lại các ô nhập liệu
            $(".login-input").show();

            // Xóa dữ liệu cũ
            $("#username").val("");
            $("#password").val("");

            // Đưa thông báo về ban đầu
            $("#message")
                .text("Thông báo")
                .removeClass("success error");

            // Đổi nút Logout thành Login
            $(this).text("Login");

        }

    });

});
