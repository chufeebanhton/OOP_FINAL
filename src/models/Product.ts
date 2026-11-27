export abstract class Product {
    id: string;
    maSP: string;
    tenSP: string;
    soluong: number = 0;
    dongia: number = 0;
    hinhanh: string;
    constructor(
        id: string,
        maSP: string,
        tenSP: string,
        hinhanh: string
    ) {
            this.id = id;
            this.maSP = maSP;
            this.tenSP = tenSP;
            this.hinhanh = hinhanh;
    }

    setSoLuong(sl: number): void | false {
        if (sl < 0) return false;
        this.soluong = sl;
    }
    setDonGia(dg: number): void | false {
        if(dg < 0) return false;
        this.dongia = dg;
    }

    getDonGia(): number {
        return this.dongia;
    }

    getSoLuong(): number {
    return this.soluong;
    }

    displayDiscount(): any {
        const discount = this.calculateDiscount();

        return {
            tenSP: this.tenSP,
            donGia: this.dongia,
            tienGiam: discount,
            giaSauGiam: this.dongia - discount
        };
    }

    getThanhTien(): number {
        return this.soluong * this.dongia;
    }
    
    abstract calculateDiscount(): number;
    abstract displayInfo(): void;
}