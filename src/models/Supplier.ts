import { Product } from './Product';

export class Supplier {
    constructor(
        public id: number,
        public supplierName: string,
        public products: Product[] = []
    ) {}

    addProduct(product: Product): void {
        this.products.push(product);
    }

    displayProducts() {
        return this.products.map(product => ({
            tenSP: product.tenSP,
            nhaCungCap: this.supplierName
        }));
    }
}