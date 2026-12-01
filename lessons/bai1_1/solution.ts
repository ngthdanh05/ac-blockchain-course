import { createHash } from "node:crypto";

export type Block = {
  index: number;
  timestamp: string;
  transactions: any[];
  previous_hash: string;
  current_hash: string;
};

export function isValidBlock(block: Block): boolean {
  // Thứ tự ghép và cách serialize phải giống lúc tạo block.
  const value = block.index + block.timestamp
    + JSON.stringify(block.transactions) + block.previous_hash;
  const expectedHash = createHash("sha256").update(value).digest("hex");

  return block.current_hash === expectedHash;
}
