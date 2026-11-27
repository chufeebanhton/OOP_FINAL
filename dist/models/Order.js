"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = exports.OrderItem = void 0;
class OrderItem {
    product;
    quantity;
    constructor(product, quantity) {
        this.product = product;
        this.quantity = quantity;
    }
    getAmount() {
        return this.quantity * this.product.dongia;
    }
}
exports.OrderItem = OrderItem;
class Order {
    orderId;
    items;
    constructor(orderId) {
        this.orderId = orderId;
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    displayOrder() {
        console.log(`\n========== ORDER #${this.orderId} ==========`);
        console.log("Mã SP".padEnd(12), "Tên sản phẩm".padEnd(20), "Số lượng".padEnd(12), "Đơn giá".padEnd(15), "Thành tiền");
        let total = 0;
        for (const item of this.items) {
            const product = item.product;
            const amount = item.getAmount();
            total += amount;
            console.log(product.maSP.padEnd(12), product.tenSP.padEnd(20), String(item.quantity).padEnd(12), product.dongia.toLocaleString("vi-VN").padEnd(15), amount.toLocaleString("vi-VN"));
        }
        console.log("-----------------------------------------------");
        console.log(`TỔNG TIỀN: ${total.toLocaleString("vi-VN")} VNĐ`);
    }
}
exports.Order = Order;
