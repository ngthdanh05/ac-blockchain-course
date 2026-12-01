# Bài 1.1 – Kiểm tra tính hợp lệ của Block (Blockchain cơ bản)

## Mô tả
Bạn được cung cấp một object dạng block:

```ts
{
  index: number;
  timestamp: string;
  transactions: any[];
  previous_hash: string;
  current_hash: string;
}
```

Viết hàm `isValidBlock(block)` để kiểm tra:
- current_hash phải đúng bằng hash SHA256 của index + timestamp + transactions + previous_hash

Quy ước tạo hash của bài này:

```ts
const value = index + timestamp + JSON.stringify(transactions) + previous_hash;
// SHA256(value), chuỗi đầu vào UTF-8, kết quả hex chữ thường.
```

Không đưa `current_hash` vào dữ liệu băm. Hàm chỉ kiểm tra hash của block,
không kiểm tra liên kết với block trước, nội dung giao dịch hay toàn bộ blockchain.

## Ví dụ chạy
```ts
console.log(isValidBlock(block)); // true hoặc false
```
