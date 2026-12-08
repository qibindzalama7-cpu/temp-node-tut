// Modules - Encapsulated Code (only sharing what we want)
// CommonJS <-- Node uses CommonJS, every file is a module in Node (by default)

// Inoder to access we use require.
const {john, peter} = require("./4-names");
const sayHi = require("./utils");
const data = require("./alternative-exporting");

// Node invokes a module when importing it!
require("./mind-grenade");

console.log(data);
sayHi(john);
sayHi(peter);



