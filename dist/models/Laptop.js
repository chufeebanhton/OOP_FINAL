"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Laptop = void 0;
const Product_1 = require("./Product");
class Laptop extends Product_1.Product {
    discount;
    constructor(id, maSP, tenSP, hinhanh, discount) {
        super(id, maSP, tenSP, hinhanh);
        this.discount = discount;
    }
    ;
    calculateDiscount() {
        return this.getDonGia() * (1 - this.discount / 100);
    }
    displayInfo() {
        const arr = [
            {
                "ID": this.id,
                "Product Code ": this.maSP,
                "Product Name ": this.tenSP,
                "Product Image ": this.hinhanh,
                "Product Amount ": this.getDonGia(),
                "Product quantity: ": this.getSoLuong(),
            }
        ];
        return arr;
    }
    ;
}
exports.Laptop = Laptop;
// const myLaptop = new Laptop('001', 'asd', 'asdsad', 'asdsad', 30);
// myLaptop.setDonGia(100);
// myLaptop.setSoLuong(20);
// const ds = myLaptop.calculateDiscount();
// console.table(myLaptop.displayInfo());
