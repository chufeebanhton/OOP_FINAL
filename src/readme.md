# OOP FINAL

### MODELS

``` OOP
                     Product (Abstract)
                  /      |      \
                 /       |       \
            Laptop     Phone    Accessory
                 Inheritance

            Supplier 1 ---------------- * Product
                        Association

            Warehouse 1 ◇------------- * Product
                        Aggregation

            Order 1 ◆----------------- * OrderItem
                        Composition

            OrderItem * --------------- 1 Product
                            Association
```

### Encapsulation: Bảo vệ dữ liệu bằng access modifier, getter và setter.

### Inheritance: Sử dụng extends để kế thừa.

### Polymorphism: Cùng phương thức, khác hành vi thông qua overriding.

### Abstraction: Sử dụng abstract class và abstract method.
---                     ---                                 ---
### Association: Hai đối tượng liên kết nhưng độc lập vòng đời.

### Aggregation: Quan hệ toàn thể – thành phần, vòng đời độc lập.

### Composition: Quan hệ toàn thể – thành phần, vòng đời phụ thuộc.

### Overriding: Lớp con triển khai lại phương thức của lớp cha.