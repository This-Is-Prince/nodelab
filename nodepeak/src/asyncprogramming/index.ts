import fs from 'fs';
import EventEmitter from 'events';

console.log("Program started.");

async function sleep(num: number) {
    console.log("Sleeping for 5 seconds");
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(null);
            console.log("Sleep completed");
        }, num * 1000);
    });
}

async function runTimeout(run: boolean) {
    if (!run) {
        return;
    }

    const timerId = setTimeout((arg1, arg2) => {
        console.log(arg1, arg2)
    }, 2000, "A", "B", "C");

    await sleep(5);
    
    // clearTimeout(timerId);
    
    console.log("Waiting for the timer...");
}

async function runInterval(run: boolean) {
    if (!run) {
        return;
    }

    let count = 0;
    console.log("Starting the interval...");

    const intervalId = setInterval(() => {
        count++;
        console.log(`Interval tick #${count}`);
    }, 1000);

    setTimeout(() => {
        clearInterval(intervalId);
        console.log("Interval stopped.");
    }, 5500);
}

async function runImmediate(run: boolean) {
    if (!run) {
        return;
    }

    // const fs = require('fs');

    console.log(`1. Sync start`);

    setTimeout(() => {
        console.log('5. setTimeout')
    }, 0);

    fs.readFile(__filename, () => {
        console.log('--- Inside I/O Callback ---');
        setImmediate(() => console.log('7. setImmediate (inside I/O)'));
        process.nextTick(() => console.log('6. nextTick (inside I/O)'));
        console.log('--- End I/O Callback ---');
    });

    setImmediate(() => {
        console.log('8. setImmediate');
    });

    process.nextTick(() => {
        console.log('2. nextTick');
    });

    Promise.resolve().then(() => {
        console.log('3. Promise');
    });

    console.log('4. Sync End');
}

async function runEventEmitter(run: boolean) {
    if (!run) {
        return;
    }

    type TLevel = 'info' | 'error';

    class Logger extends EventEmitter {
        log(level: TLevel, message: string) {
            const logData = { time: new Date(), message };

            this.emit<TLevel>(level, logData);
        }
    }

    const logger = new Logger();

    logger.on<TLevel>('info', (data) => {
        console.log(`[INFO] ${data.time.toISOString()}: ${data.message}`);
    });

    logger.on<TLevel>('error', (data) => {
        console.log(`[ERROR] ${data.time.toISOString()}: ${data.message}`);
    });

    logger.log('info', 'User logged in.');
    logger.log('info', 'Data fetched from database.');
    logger.log('error', 'Failed to connect to payment gateway.');
    process.nextTick(() => {
        console.log('Program ends');
    })
}


function Start(run: boolean) {
    if (!run) {
        return;
    }

    runTimeout(false);
    runInterval(false);
    runImmediate(false);
    runEventEmitter(true);
}

export {
    Start
};