import "server-only";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const options = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, options, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt);
  return `scrypt:${salt}:${key.toString("hex")}`;
}

export async function verifyPassword(password: string, stored?: string) {
  const [algorithm, salt, key] = stored?.split(":") ?? [];
  const actual = await derive(
    password,
    salt ?? "00000000000000000000000000000000",
  );
  if (algorithm !== "scrypt" || !key || !/^[a-f0-9]{128}$/.test(key))
    return false;
  return timingSafeEqual(actual, Buffer.from(key, "hex"));
}
