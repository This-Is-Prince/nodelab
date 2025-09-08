// console.log(global);

// console.log();

// console.log(this);

// console.log("\n", global.process.argv)

// console.log("\n", exports);
// console.log("\n", module);
// console.log("\n", require);
// console.log("\n", __filename);
// console.log("\n", __dirname);
// console.log("\n", process.env);

const fs = require('fs');

console.log("Start");

fs.readFile(__filename, () => {
  console.log('7. I/O (readFile) finished');
});

setImmediate(() => {
    console.log('Set Immediate')
})

setTimeout(() => {
    console.log('Set Timeout')
}, 0);


setInterval(() => {
    console.log('Set Interval')
}, 60 * 1000)

const promise = new Promise((resolve, reject) => {
    resolve("Promise");
});

promise.then(() => {
            console.log("Promise Then");
        }).catch(() => {
            console.log("Catch Then");
        })

process.nextTick(() => {
    console.log("nextTick 1");
})

process.nextTick(() => {
    console.log("nextTick 2");
})