const path = require("path");

// platform specific separator
console.log(path.sep);

// join method
const filePath = path.join('content', 'subfolder', 'test.txt');
console.log(filePath);

// base name
const base = path.basename(filePath);
console.log(base);

// return absolute path provided relative path
const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt');
console.log(absolute);