// Synchronous
const {readFileSync, writeFileSync} = require('fs'); // const fs = require('fs); 
console.log("Start");
// const readFile = fs.readFileSync; 
// const writeFile = fs.writeFileSync;

// Reading files; provide file path and encoding
const first = readFileSync("../content/first.txt", "utf-8")
const second = readFileSync("../content/second.txt", "utf-8")
console.log(first, second);

// Writing files; provide file path
// (node creates new one if not there and overrides the existing file if there),
//  and value to pass to file
// {flag: 'a'} argument is used if we want to append content to existing file.

writeFileSync(
    '../content/result-sync.txt',
    `Here is the result: ${first}, ${second}`, 
    { flag: 'a'}
);
console.log("Done with this task");
console.log("Starting the next one");

