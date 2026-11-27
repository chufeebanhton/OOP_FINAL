"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Supplier = void 0;
class Supplier {
    id;
    supplierName;
    products;
    constructor(id, supplierName, products = []) {
        this.id = id;
        this.supplierName = supplierName;
        this.products = products;
    }
    addProduct(product) {
        this.products.push(product);
    }
    displayProducts() {
        return this.products.map(product => ({
            tenSP: product.tenSP,
            nhaCungCap: this.supplierName
        }));
    }
}
exports.Supplier = Supplier;
