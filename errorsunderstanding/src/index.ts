// process.on('uncaughtException', (err, origin) => {
//     console.log(`Caught exception: ${err}`);
//     console.error(`Exception origin: ${origin}`);
  
//     console.log('Performing cleanup before shutting down...');

//     process.exit(1);
// });


// function willThrowError() {
//     console.log('This function is about to throw an error...');
//     throw new Error("Something went very wrong!");
// }

// willThrowError();

import fs from 'fs/promises';

// fs.readFile(, (err, data) => {
//     if (err) {
//         console.error('Failed to read file:', err.message);
//         return;
//     }

//     console.log('File read successfully.');
// });

fs.readFile('a-file-that-does-not-exist.txt')
.then((data) => {
    console.log('File read successfully.', data);
})
.catch((err) => {
    debugger;
    console.error("Promise was rejected:", err.message);
});

// async function readFile() {
//     try {
//         const data = await fs.readFile('a-file-that-does-not-exist.txt');
//         console.log('File content: ', data);
//     } catch (error) {
//         console.log('Async/await caught an error:', (error as any).message);
//     }
// }

// readFile();

/** Stack Trace */
// function functionA() {
//     functionB();
// }

// function functionB() {
//     functionC();
// }

// function functionC() {
//     throw new Error('The error happened here!');
// }

// functionA();

/** Debugger */
// function calculateSum(max: any) {
//     let total =0;
//     for (let i = 0; i <= max; i++) {
//         total += i;
//         if (i === 3) {
//             debugger;
//         }
//     }
//     return total;
// }

// const result = calculateSum(5);
// console.log('The final result is: ', result);