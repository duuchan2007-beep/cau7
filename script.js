// Hiển thị ảnh khi đưa chuột hoặc dùng phím Tab
function upDate(previewPic) {

    console.log("Đã di chuyển đến ảnh:", previewPic.alt);

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    imageDiv.innerHTML = previewPic.alt;
}

// Khôi phục trạng thái ban đầu khi rời khỏi ảnh
function undo() {

    console.log("Đã rời khỏi ảnh");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "";
    imageDiv.innerHTML = "Di chuột hoặc nhấn Tab vào ảnh để xem trước";
}

// Thêm thuộc tính tabindex cho tất cả ảnh
function addTabIndex() {

    console.log("Trang đã tải xong");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}

// Gọi hàm khi trang được tải
window.onload = addTabIndex;