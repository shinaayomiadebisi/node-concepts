// Event loop is a call mechanism in js

// timer -> pending callbacks -> idle, prepare -> poll -> check -> close callback
const fs = require("fs");
const crypto = require("crypto");

console.log("1. script start");

setTimeout(() => {
  console.log("2. setTImeout 0s callback (microtask)");
}, 0);

setTimeout(() => {
  console.log("3. setTImeout 0s callback (microtask)");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback (check)"); //check face
});

Promise.resolve().then(() => {
  console.log("5. Promise resolved (microtask)");
});

process.nextTick(() => {
  console.log("6. process.nextTick callback (microtask)");
});

fs.readFile(__filename, () => {
  console.log("7. file read operation (Input/Output callback)");
});

crypto.pbkdf2("secret", "salt", 10000, 64, "sha512", (err, key) => {
  if (err) throw err;
  console.log("8. pbkdf2 operation completed (CPU intensive task)");
});

console.log("9. script ends");
console.log("stop");
