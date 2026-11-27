"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    id;
    maSP;
    tenSP;
    soluong = 0;
    dongia = 0;
    hinhanh;
    constructor(id, maSP, tenSP, hinhanh) {
        this.id = id;
        this.maSP = maSP;
        this.tenSP = tenSP;
        this.hinhanh = hinhanh;
    }
    setSoLuong(sl) {
        if (sl < 0)
            return false;
        this.soluong = sl;
    }
    setDonGia(dg) {
        if (dg < 0)
            return false;
        this.dongia = dg;
    }
    getDonGia() {
        return this.dongia;
    }
    getSoLuong() {
        return this.soluong;
    }
    displayDiscount() {
        const discount = this.calculateDiscount();
        return {
            tenSP: this.tenSP,
            donGia: this.dongia,
            tienGiam: discount,
            giaSauGiam: this.dongia - discount
        };
    }
    getThanhTien() {
        return this.soluong * this.dongia;
    }
}
exports.Product = Product;
