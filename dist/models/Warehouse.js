"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Warehouse = void 0;
class Warehouse {
    warehouseName;
    products;
    constructor(warehouseName) {
        this.warehouseName = warehouseName;
        this.products = [];
    }
    addProduct(product) {
        this.products.push(product);
    }
    removeProduct(id) {
        const index = this.products.findIndex(product => product.id === id);
        if (index === -1) {
            return false;
        }
        this.products.splice(index, 1);
        return true;
    }
    displayProducts() {
        return this.products.map(product => ({
            id: product.id,
            maSP: product.maSP,
            tenSP: product.tenSP,
            soLuong: product.soluong,
            donGia: product.dongia
        }));
    }
}
exports.Warehouse = Warehouse;
