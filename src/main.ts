import { Order } from "./models/Order";
import { OrderItem } from "./models/OrderItem";
import { Laptop } from "./models/Laptop";
import { Phone } from "./models/Phone";
import { Accessory } from "./models/Accessory";
import { Product } from "./models/Product";
import { Supplier } from "./models/Supplier";
import { Warehouse } from "./models/Warehouse";
// Khởi tạo sản phẩm
const laptop = new Laptop(
    "001", "SP001", "Laptop Dell", "depxox.jp", 10
);

const iphone = new Phone(
    "002", "SP002", "iPhone 15", "iphone.jpg", 10
);

const headphone = new Accessory(
    "003", "SP003", "Tai nghe Sony", "sony.jpg", 10
);

// Câu 4
console.log('\n\n\n')
console.log("===== Câu 4 ======");
console.log(`Hiển thị thông tin ít nhất một laptop, một phone và một Accessory`);
console.log('\n');

// Set đơn giá
laptop.setDonGia(10_000_000); // laptop
laptop.setSoLuong(20);

iphone.setDonGia(15_000_000); // phone
iphone.setSoLuong(10);

headphone.setDonGia(5_000_000); // headphone
headphone.setSoLuong(5);

console.table(laptop.displayInfo());
console.table(iphone.displayInfo());
console.table(headphone.displayInfo());


// Câu 6
console.log('\n\n\n');
console.log("===== Câu 6 ======");
console.log("Hiển thị: Tên sản phẩm, Đơn giá, Tiền giảm, Giá sau giảm.");
console.log('\n');

const products: Product[] = [
    laptop,
    iphone,
    headphone
];

// Hiển thị: Tên sản phẩm, Đơn giá, Tiền giảm, Giá sau giảm.
const discountTable = products.map(product => product.displayDiscount());

console.table(discountTable);

// Câu 7
console.log('\n\n\n');
console.log("===== Câu 7 ======");
console.log("Hiển thị tên sản phẩm và tên nhà cung cấp.");
console.log('\n');

const dell = new Supplier(1, "Dell Việt Nam");
const apple = new Supplier(2, "Apple Việt Nam");
const sony = new Supplier(3, "Sony");

dell.addProduct(laptop);
apple.addProduct(iphone);
sony.addProduct(headphone);

console.table([
    ...dell.displayProducts(),
    ...apple.displayProducts(),
    ...sony.displayProducts()
]);


// Câu 8
console.log('\n\n\n');
console.log("===== Câu 8 ======");
console.log("Hiển thị danh sách sản phẩm trong kho.");
console.log('\n');

const warehouse = new Warehouse("Kho CNTT Đà Nẵng");

for (const product of products) {
    warehouse.addProduct(product);
}

console.log(warehouse.warehouseName);
console.table(warehouse.displayProducts());

// Câu 9
console.log('\n\n\n');
console.log("===== Câu 9 ======");
console.log("Hiển thị: Mã SP, Tên SP, Số lượng, Đơn giá, Thành tiền.");
console.log('\n');

// // Khởi tạo Order
const order = new Order(1);

// // Thêm các OrderItem
order.addItem(new OrderItem(laptop, 2));
order.addItem(new OrderItem(iphone, 1));
order.addItem(new OrderItem(headphone, 5));

// // Hiển thị đơn hàng
order.displayOrder();

//-------------------------------------------
// Câu 10 Duyệt mảng bằng for of 
console.log('\n\n\n');
console.log("===== Câu 10 ======");
console.log("Duyệt mảng bằng for of ");
console.log('\n');

for (const product of products) {
    product.displayInfo();

    console.log(
        "Tiền giảm:",
        product.calculateDiscount().toLocaleString("vi-VN")
    );
}

// Câu 11
console.log('\n\n\n');
console.log("===== Câu 11 ======");
console.log('\n');

console.table(
    products.map(product => ({
        maSP: product.maSP,
        tenSP: product.tenSP,
        soLuong: product.soluong,
        donGia: product.dongia,
        thanhTien: product.getThanhTien()
    }))
);

// Câu 12
console.log('\n\n\n');
console.log("===== Câu 12 ======");
console.log('\n');

console.log(
    products.reduce((max, product) =>
        product.dongia > max.dongia ? product : max
    )
);

// Câu 13
console.log('\n\n\n');
console.log("===== Câu 13 ======");
console.log('\n');

console.log(
    products.reduce((max, product) =>
        product.soluong > max.soluong ? product : max
    )
);

// Câu 14
console.log('\n\n\n');
console.log("===== Câu 14 ======");
console.log('\n');

products.sort((a, b) => b.dongia - a.dongia);

console.table(
    products.map(product => ({
        maSP: product.maSP,
        tenSP: product.tenSP,
        dongia: product.dongia
    }))
);

// Câu 15
console.log('\n\n\n');
console.log("===== Câu 15 ======");
console.log('\n');
console.log('\n\n\n');
console.log(
    "Tổng giá trị kho:",
    warehouse.products.reduce(
        (total, product) => total + product.getThanhTien(),
        0
    ).toLocaleString("vi-VN"),
    "VNĐ"
);

console.log('\n\n\n');
console.log("===== END ======");