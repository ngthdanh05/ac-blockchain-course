import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { isValidBlock, Block } from "./solution";

function withHash(block: Omit<Block, "current_hash">): Block {
  const value = block.index + block.timestamp
    + JSON.stringify(block.transactions) + block.previous_hash;
  return {
    ...block,
    current_hash: createHash("sha256").update(value).digest("hex"),
  };
}

const genesis = withHash({
  index: 0,
  timestamp: "2024-01-01T00:00:00Z",
  transactions: [],
  previous_hash: "0",
});

// Giá trị cố định giúp kiểm tra độc lập với helper tạo hash ở trên.
assert.equal(
  genesis.current_hash,
  "3c1d9def900d95f75330db885ac83a6ff7bfa9ecc6ad337ba2f40725438b6041",
);
assert.equal(isValidBlock(genesis), true, "Genesis block hợp lệ");
assert.equal(isValidBlock({ ...genesis, current_hash: "invalid_hash" }), false, "Hash sai");
assert.equal(isValidBlock({ ...genesis, current_hash: "" }), false, "Hash rỗng");

const block = withHash({
  index: 1,
  timestamp: "2024-01-01T00:01:00Z",
  transactions: [{ from: "Alice", to: "Bob", amount: 10 }],
  previous_hash: genesis.current_hash,
});
const original = JSON.stringify(block);
assert.equal(isValidBlock(block), true, "Block có giao dịch hợp lệ");
assert.equal(JSON.stringify(block), original, "Không sửa dữ liệu đầu vào");

const tamperedBlocks: Block[] = [
  { ...block, index: 2 },
  { ...block, timestamp: "2024-01-02T00:00:00Z" },
  { ...block, transactions: [{ from: "Alice", to: "Bob", amount: 100 }] },
  { ...block, previous_hash: "changed" },
];

for (const tampered of tamperedBlocks) {
  assert.equal(isValidBlock(tampered), false, "Phát hiện dữ liệu block bị thay đổi");
}

console.log("Đã qua 10 kiểm tra bài 1.1.");
