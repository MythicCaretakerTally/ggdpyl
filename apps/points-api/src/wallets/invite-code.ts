// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { randomInt } from "node:crypto";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const LENGTH = 8;

export function randomCodeSuffix(length: number): string {
  let suffix = "";
  for (let i = 0; i < length; i++) suffix += ALPHABET[randomInt(ALPHABET.length)];
  return suffix;
}

export function randomInviteCode(): string {
  return randomCodeSuffix(LENGTH);
}
