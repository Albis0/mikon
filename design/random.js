// Mersenne Twister seeded with a word, so every icon is drawn the same way on each run.
import { createHash } from "node:crypto";

export class Random {
  constructor(word) {
    const text = Buffer.from(word), bytes = Buffer.concat([text, createHash("sha512").update(text).digest()]);
    const key = [];
    for (let end = bytes.length; end > 0; end -= 4) key.push([...bytes.subarray(Math.max(0, end - 4), end)].reduce((n, b) => n * 256 + b, 0));
    while (key.length > 1 && key.at(-1) === 0) key.pop();
    const s = (this.state = new Uint32Array(624));
    s[0] = 19650218;
    for (let i = 1; i < 624; i++) s[i] = Math.imul(1812433253, s[i - 1] ^ (s[i - 1] >>> 30)) + i;
    let i = 1, j = 0;
    const step = () => { if (++i >= 624) { s[0] = s[623]; i = 1; } };
    for (let k = Math.max(624, key.length); k; k--) {
      s[i] = (s[i] ^ Math.imul(s[i - 1] ^ (s[i - 1] >>> 30), 1664525)) + key[j] + j;
      step();
      if (++j >= key.length) j = 0;
    }
    for (let k = 623; k; k--) { s[i] = (s[i] ^ Math.imul(s[i - 1] ^ (s[i - 1] >>> 30), 1566083941)) - i; step(); }
    s[0] = 0x80000000;
    this.at = 624;
  }
  next() {
    const s = this.state;
    if (this.at === 624) {
      for (let i = 0; i < 624; i++) {
        const y = (s[i] & 0x80000000) | (s[(i + 1) % 624] & 0x7fffffff);
        s[i] = s[(i + 397) % 624] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0);
      }
      this.at = 0;
    }
    let y = s[this.at++];
    y ^= y >>> 11; y ^= (y << 7) & 0x9d2c5680; y ^= (y << 15) & 0xefc60000; y ^= y >>> 18;
    return y >>> 0;
  }
  random() { const a = this.next() >>> 5, b = this.next() >>> 6; return (a * 67108864 + b) / 9007199254740992; }
  uniform(a, b) { return a + (b - a) * this.random(); }
  randrange(n) {
    const bits = 32 - Math.clz32(n);
    let r = this.next() >>> (32 - bits);
    while (r >= n) r = this.next() >>> (32 - bits);
    return r;
  }
  choice(list) { return list[this.randrange(list.length)]; }
}
