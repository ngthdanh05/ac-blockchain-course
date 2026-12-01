# Blockchain Course — Apps Cyclone

Repo lưu bài tập theo từng tuần học. `baiX_Y` là bài Y của tuần X;
đọc đề trong từng thư mục để biết môi trường thực hành.

## Cài đặt và chạy

Dùng Node.js 22 để khớp môi trường đã kiểm tra (`.nvmrc` đã khai báo phiên bản này,
`@types/node` dùng nhánh 22 tương ứng). Từ thư mục gốc:

```bash
npm ci
npm run lessons
npm run lesson -- bai1_1
npm test
npm run typecheck
```

Không cần cài TypeScript hoặc ts-node toàn cục. `npm ci` cài đúng phiên bản
trong `package-lock.json`, gồm cả công cụ phát triển.

- `npm run lesson -- <tên bài>`: chạy riêng script của bài được chọn.
- `npm run lessons`: liệt kê tên bài, dùng được cả trên Windows PowerShell.
- `npm test`: hiện chỉ chạy bài mẫu đã hoàn thành `bai1_1`, không chạy RPC hay các bài còn TODO.
- `npm run typecheck`: kiểm tra TypeScript toàn repo, không sinh file JavaScript.
  Hiện lệnh này còn báo lỗi ở `bai2_1/solution.ts` vì constructor và hàm trả về chưa được làm.
  Đây là bài tập còn trống; hoàn thành bài đó rồi chạy lại, giữ nguyên chế độ `strict`.

## Luồng code

```text
npm run lesson -- bai1_1
  -> ts-node run.ts
  -> kiểm tra tên bài trong lessons/
  -> chạy lessons/bai1_1/test.ts trong process Node riêng
  -> test.ts import solution.ts và kiểm tra kết quả
  -> trả mã 0 khi script thành công, mã khác 0 khi script thất bại
```

Runner chờ process của bài kết thúc, bao gồm tác vụ bất đồng bộ. Dòng
“Đã chạy xong script bài” chỉ xác nhận script kết thúc, không xác nhận đã deploy
hay đã kiểm thử Solidity. Assertion phải ném lỗi để process trả mã thất bại;
`console.log`, `console.assert` hoặc `.catch(console.error)` không bảo đảm điều này.

## Bản đồ bài học

| Tuần / bài | Nội dung | Nơi thực hành |
| --- | --- | --- |
| 1 — `bai1_1` | Kiểm tra SHA256 của block | TypeScript local, đã có lời giải mẫu và assertion |
| 2 — `bai2_1` | Class mô phỏng smart contract | TypeScript local, còn TODO |
| 2 — `bai2_3` | Contract Welcome | Remix; tiêu đề đề gốc đang ghi 2.2 |
| 3 — `bai3_1`, `bai3_2` | Profile, điều kiện và quyền truy cập | Remix |
| 4 — `bai4_1`, `bai4_2`, `bai4_3` | Registry, modifier/event, voting | Remix |
| 5 — `bai5_2` | Deploy và tương tác Counter | Repo `ac-hardhat-template` được dẫn trong đề |
| 5 — `bai5_3` | Đọc contract qua ABI và ethers | Script TypeScript gọi RPC Sepolia |
| 6 — `bai6_1`, `bai6_3` | ERC20, ERC721 | Hardhat; script local còn ABI trống và TODO |
| 7 — `bai7_1`, `bai7_2` | Mint ERC20 và verify | Hardhat / Etherscan |

Repo hiện có 14 thư mục bài, không chứa cấu hình Hardhat hoặc source Solidity.
`ethers` phục vụ các script tương tác blockchain; `ts-node`, `typescript` và
`@types/node` là công cụ phát triển. Không có frontend hay backend riêng.

## Cách làm bài hằng tuần

1. Mở `lessons/baiX_Y/problem.md` hoặc `README.md` và đọc yêu cầu.
2. Với bài TypeScript, viết `solution.ts`, chạy `npm run lesson -- baiX_Y`.
3. Với bài Remix, lưu source `.sol` và bằng chứng kết quả vào thư mục bài.
4. Với bài Hardhat, dùng template được đề chỉ định. Các lệnh Hardhat trong đề
   chạy tại project Hardhat đó; repo này chưa cài Hardhat.
5. Kiểm tra diff và commit theo bài, ví dụ `git commit -m "Hoan thanh bai1_1"`.

Có thể lưu thêm ghi chú và ảnh kết quả trong thư mục bài để theo dõi tiến độ.
Các bài tương lai vẫn giữ nguyên để thực hành dần.

## Những điểm cần lưu ý khi tới bài sau

- Các `test.ts` của bài Remix/Hardhat chủ yếu chỉ in hướng dẫn, chưa kiểm thử contract.
- Test bài 2.1 dùng `console.assert`; cần chuyển sang assertion ném lỗi khi làm bài.
- Bài 5.3: địa chỉ minh họa trong đề khác địa chỉ trong script; phải chọn địa chỉ
  contract đã deploy và RPC phù hợp trước khi chạy. Chưa xác minh endpoint hoặc contract trên mạng.
- Bài 6.1 và 6.3 chưa có ABI hoàn chỉnh. Bài mint NFT còn cần signer để gửi transaction.
- Script mạng hiện dùng `main().catch(console.error)` nên có thể in lỗi nhưng vẫn trả
  mã 0; khi hoàn thiện, đặt `process.exitCode = 1` trong nhánh catch.
- Không lưu private key trong source. `.env` đã được gitignore; thêm cấu hình mạng
  theo yêu cầu bài khi bắt đầu phần deploy.

## Bài mẫu 1.1

`isValidBlock` ghép `index + timestamp + JSON.stringify(transactions) + previous_hash`,
băm SHA256 rồi so sánh chuỗi hex với `current_hash`. Thứ tự và cách serialize phải
khớp lúc tạo block. Kiểm tra hash này không xác minh tính hợp lệ của giao dịch
hoặc cả chuỗi blockchain.

Test kiểm tra block hợp lệ, hash sai/rỗng, thay đổi từng trường dữ liệu và việc hàm
không sửa đầu vào. Chạy lại bằng `npm test`.
