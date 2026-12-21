// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { unpack } = require("../../src/storage");

const word = (9n << 128n) | 7n;
console.log(`small = ${unpack(word, 0, 16)}`);
console.log(`big = ${unpack(word, 16, 16)}`);
