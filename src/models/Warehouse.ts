import { Product } from "./Product";

export class Warehouse {
    warehouseName: string;
    products: Product[];

    constructor(warehouseName: string) {
        this.warehouseName = warehouseName;
        this.products = [];
    }

    addProduct(product: Product): void {
        this.products.push(product);
    }

    removeProduct(id: string): boolean {
        const index = this.products.findIndex(
            product => product.id === id
        );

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