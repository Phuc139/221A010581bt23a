var diem = 0;
var thoiGianConLai = 0;
var dangChoi = false;
var boDemThoiGian;

var gameArea = document.getElementById("gameArea");
var target = document.getElementById("target");
var scoreDisplay = document.getElementById("scoreDisplay");
var timeDisplay = document.getElementById("timeDisplay");
var timeSelect = document.getElementById("timeSelect");
var btnStart = document.getElementById("btnStart");
var btnBg = document.getElementById("btnBg");
var btnPlayer = document.getElementById("btnPlayer");

function batDauChoi() {
    diem = 0;
    scoreDisplay.innerText = diem;
    thoiGianConLai = parseInt(timeSelect.value);
    timeDisplay.innerText = thoiGianConLai;

    dangChoi = true;
    btnStart.disabled = true;
    timeSelect.disabled = true;

    target.style.display = "block";
    diChuyenMucTieu();

    clearInterval(boDemThoiGian);
    boDemThoiGian = setInterval(function() {
        thoiGianConLai--;
        timeDisplay.innerText = thoiGianConLai;

        if (thoiGianConLai <= 0) {
            ketThucTroChoi();
        }
    }, 1000);
}

function congDiem() {
    if (dangChoi == false) {
        return;
    }

    diem++;
    scoreDisplay.innerText = diem;
    diChuyenMucTieu();
}

function diChuyenMucTieu() {
    var maxX = 600 - 45;
    var maxY = 400 - 45;

    var randomX = Math.floor(Math.random() * maxX);
    var randomY = Math.floor(Math.random() * maxY);

    target.style.left = randomX + "px";
    target.style.top = randomY + "px";
}

function ketThucTroChoi() {
    clearInterval(boDemThoiGian);
    dangChoi = false;
    target.style.display = "none";

    btnStart.disabled = false;
    timeSelect.disabled = false;

    alert("Hết giờ! Tổng số điểm bạn đạt được là: " + diem + " điểm.");
}

function doiMauNen() {
    var danhSachMau = ["#ffffff", "#d1ecf1", "#d4edda", "#fff3cd", "#f8d7da", "#e2e3e5", "#e0cffc"];
    var viTriNgauNhien = Math.floor(Math.random() * danhSachMau.length);

    gameArea.style.backgroundColor = danhSachMau[viTriNgauNhien];
}

function hienThiNguoiChoi() {
    var maSinhVien = "221A010581";
    alert("Người chơi - Mã số sinh viên: " + maSinhVien);
}

btnStart.addEventListener("click", batDauChoi);
target.addEventListener("click", congDiem);
btnBg.addEventListener("click", doiMauNen);
btnPlayer.addEventListener("click", hienThiNguoiChoi);
