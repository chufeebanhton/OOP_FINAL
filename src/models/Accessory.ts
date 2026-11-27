import { Product } from "./Product";

export class Accessory extends Product {
    private discount: number;
    constructor(
        id: string,
        maSP: string,
        tenSP: string,
        hinhanh: string,
        discount: number
    ) {
        super(id, maSP, tenSP, hinhanh);
        this.discount = discount;
    };

    override calculateDiscount(): number {
        return this.getDonGia() * (1 - this.discount / 100);
    }
    
    override displayInfo(): any {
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
}

// const myLaptop = new Accessory('001', 'asd', 'asdsad', 'asdsad', 30);

// myLaptop.setDonGia(100);
// myLaptop.setSoLuong(20);
// const ds = myLaptop.calculateDiscount();
// console.table(myLaptop.displayInfo());