// Bai 1:
let result = document.querySelector(".result span");

const tinhDiem = (khuVuc, doiTuong, mon1, mon2, mon3) => {
    return khuVuc + doiTuong + mon1 + mon2 + mon3;
}

const trungTuyen = (diemChuan, diem) => {
    return diem >= diemChuan;
}

const kiemTraLiet = (mon1, mon2, mon3) => {
    return mon1 <= 0 || mon2 <= 0 || mon3 <= 0;
}

document.querySelector(".btn").addEventListener("click", function () {
    let diemChuan = Number(document.querySelector("#diemChuan").value);
    let khuVuc = Number(document.querySelector("#khuVuc").value);
    let doiTuong = Number(document.querySelector("#doiTuong").value);
    let mon1 = Number(document.querySelector("#mon1").value);
    let mon2 = Number(document.querySelector("#mon2").value);
    let mon3 = Number(document.querySelector("#mon3").value);

    let biLiet = kiemTraLiet(mon1, mon2, mon3);

    if (biLiet) {
        result.textContent = `Bạn đã rớt. Do có điểm nhỏ hơn hoặc bằng 0`;
        return;
    }

    let diem = tinhDiem(khuVuc, doiTuong, mon1, mon2, mon3);
    let dau = trungTuyen(diemChuan, diem);
    if (dau) {
        result.textContent = `Bạn đã đậu. Tổng điểm ${diem}`;
        return;
    } else {
        result.textContent = `Bạn đã rớt. Tổng điểm ${diem}`;
        return;
    }
});

// Bai 2:
let result2 = document.querySelector("#bai2 .result span");

const tinhTienDien = (soKW) => {
    if (soKW >= 0 && soKW <= 50) {
        return soKW * 500;
    } else if (soKW > 50 && soKW <= 100) {
        return (50 * 500) + (soKW - 50) * 650;
    } else if (soKW > 100 && soKW <= 200) {
        return (50 * 500) + (50 * 650) + (soKW - 100) * 850;
    } else if (soKW > 200 && soKW <= 350) {
        return (50 * 500) + (50 * 650) + (100 * 850) + (soKW - 200) * 1100;
    } else if (soKW > 350) {
        return (50 * 500) + (50 * 650) + (100 * 850) + (150 * 1100) + (soKW - 350) * 1300;
    } else {
        alert("Số KW không hợp lệ!")
        return 0;
    }
}

document.querySelector("#bai2 .btn").addEventListener("click", function () {
    const hoTen = document.querySelector("#bai2 #hoTen").value;
    const soKW = Number(document.querySelector("#bai2 #soKW").value);
    console.log(soKW);

    const tienDien = tinhTienDien(soKW);
    result2.textContent = `Họ tên: ${hoTen}; Tiền điện ${tienDien.toLocaleString('en-US')}`;
})

// Bài 3:

let result3 = document.querySelector("#bai3 .result span");

const tinhThuNhapChiuThue = (thuNhapNam, nguoiPhuThuoc) => {
    if (thuNhapNam <= 12e6) {
        alert("Số tiền thu nhập không hợp lệ!");
        return 0;
    } else if (nguoiPhuThuoc < 0) {
        alert("Số người phụ thuộc không hợp lệ!");
        return 0;
    }
    return (thuNhapNam - 4e6 - nguoiPhuThuoc * 1600000);
}

const tinhThue = (thue) => {
    if (thue <= 60e6) {
        return thue * 0.05;
    } else if (thue > 60e6 && thue <= 120e6) {
        // return 60e6 * 0.05 + (thue - 60e6) * 0.1;
        return thue * 0.1;
    } else if (thue > 120e6 && thue <= 210e6) {
        // return 60e6 * 0.05 + 60e6 * 0.1 + (thue - 120e6) * 0.15;
        return thue * 0.15;
    } else if (thue > 210e6 && thue <= 384e6) {
        // return 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + (thue - 210e6) * 0.2;
        return thue * 0.2;
    } else if (thue > 384e6 && thue <= 624e6) {
        // return 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + 174e6 * 0.2 + (thue - 384e6) * 0.25;
        return thue * 0.25;
    } else if (thue > 624e6 && thue <= 960e6) {
        // return 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + 174e6 * 0.2 + 240e6 * 0.25 + (thue - 624e6) * 0.3;
        return thue * 0.3;
    } else {
        // return 60e6 * 0.05 + 60e6 * 0.1 + 90e6 * 0.15 + 174e6 * 0.2 + 240e6 * 0.25 + 336e6 * 0.3 + (thue - 960e6) * 0.35;
        return thue * 0.35;
    }
}

document.querySelector("#bai3 .btn").addEventListener('click', function () {
    const hoTen = document.querySelector("#bai3 #hoTen").value;
    const thuNhap = Number(document.querySelector("#bai3 #thuNhap").value);
    const phuThuoc = Number(document.querySelector("#bai3 #phuThuoc").value);

    const soTienChiuThue = tinhThuNhapChiuThue(thuNhap, phuThuoc);
    const tienThue = tinhThue(soTienChiuThue);

    result3.textContent = `Họ tên: ${hoTen}; Tiền thuế thu nhập cá nhân: ${new Intl.NumberFormat().format(tienThue)} VND`
})

// bài 4:

const result4 = document.querySelector("#bai4 .result span");
const loaiKhach = document.querySelector("#bai4 #loaiKhach");
const wrapperSoKetNoi = document.querySelector("#bai4 #wrapperSoKetNoi");

loaiKhach.addEventListener('change', () => {
    const khach = loaiKhach.value;
    if (khach === "doanhNghiep") {
        wrapperSoKetNoi.style.display = "";
    } else {
        wrapperSoKetNoi.style.display = "none";
        document.querySelector("#soKetNoi").value = "";
    }
});

const tinhCapDan = (soKenh) => {
    if (soKenh < 0) {
        alert("Số kênh không hợp lệ!")
        return 0;
    }
    return 4.5 + 20.5 + 7.5 * soKenh;
}

const tinhCapDoanhNghiep = (soKN, soKenh) => {
    if (soKN < 0 || soKenh < 0) {
        alert("Số kết nối hoặc số kênh không hợp lệ!");
        return 0;
    }

    if (soKN <= 10) {
        return 15 + 75 + 50 * soKenh;
    } else {
        return 15 + 75 + (soKN - 10) * 5 + 50 * soKenh;
    }
}

document.querySelector("#bai4 .btn").addEventListener("click", () => {
    const maKhach = document.querySelector("#bai4 #maKhach").value;
    const khach = loaiKhach.value;
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    });
    if (khach === "dan") {
        const soKenh = document.querySelector("#bai4 #kenh").value;
        const tienCap = tinhCapDan(soKenh);
        result4.textContent = `Mã khách hàng: ${maKhach} Tiền cáp: ${formatter.format(tienCap)}`
    } else if (khach === "doanhNghiep") {
        const soKenh = document.querySelector("#bai4 #kenh").value;
        const soKN = document.querySelector("#bai4 #soKetNoi").value;
        const tinhCapDN = tinhCapDoanhNghiep(soKN, soKenh);
        result4.textContent = `Mã khách hàng: ${maKhach} Tiền cáp: ${formatter.format(tinhCapDN)}`
    } else {
        alert("Bạn chưa chọn loại khách!");
    }
})