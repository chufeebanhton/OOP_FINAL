import { Product } from "./Product";

export class OrderItem {
    product: Product;
    quantity: number;

    constructor(product: Product, quantity: number) {
        this.product = product;
        this.quantity = quantity;
    }

    getAmount(): number {
        return this.quantity * this.product.dongia;
    }
}