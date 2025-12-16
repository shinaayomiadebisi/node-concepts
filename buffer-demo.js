// Buffer: Are objects that helps handle binary data
// works with; file system operations, cryptography, image processing

const bufferOne = Buffer.alloc(10); //allocate a buffer of 10 bytes -> zeros
console.log(bufferOne);

const bufferFromString = Buffer.from("Hello");
console.log(bufferFromString);

const bufferFromArrayOfIntegers = Buffer.from([1, 2, 3, 4, 5, 0]);
console.log(bufferFromArrayOfIntegers);

bufferOne.write("Sangam");
console.log("After writing Node js to bufferOne", bufferOne.toString());

console.log(bufferFromString[0]);

console.log(bufferFromString.slice(0, 3));

const concatBuffs = Buffer.concat([bufferOne, bufferFromString]);
console.log(concatBuffs);

console.log(concatBuffs.toJSON());
