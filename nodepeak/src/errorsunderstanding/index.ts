import fs from 'fs';
import fsp from 'fs/promises';

function runError(run: boolean) {
    if (!run) {
        return;
    }

    process.on('uncaughtException', (err, origin) => {
        console.log(`Caught exception: ${err}`);
        console.error(`Exception origin: ${origin}`);
    
        console.log('Performing cleanup before shutting down...');

        process.exit(1);
    });


    function willThrowError() {
        console.log('This function is about to throw an error...');
        throw new Error("Something went very wrong!");
    }

    willThrowError();
}

function runErrorCallbackErrFirst(run: boolean) {
    if (!run) {
        return;
    }

    fs.readFile('a-file-that-does-not-exist.txt', (err: any, data: any) => {
        if (err) {
            console.error('Failed to read file:', err.message);
            return;
        }

        console.log('File read successfully.');
    });

}

function runErrorAsyncCallbackCatch(run: boolean) {
    if (!run) {
        return;
    }

    fsp.readFile('a-file-that-does-not-exist.txt')
    .then((data) => {
        console.log('File read successfully.', data);
    })
    .catch((err) => {
        console.error("Promise was rejected:", err.message);
    });
}

function runErrorAsyncTryCatch(run: boolean) {
    if (!run) {
        return;
    }

    async function readFile() {
        try {
            const data = await fsp.readFile('a-file-that-does-not-exist.txt');
            console.log('File content: ', data);
        } catch (error) {
            console.log('Async/await caught an error:', (error as any).message);
        }
    }

    readFile();
}

function runStackTrace(run: boolean) {
    if (!run) {
        return;
    }

    function functionA() {
        functionB();
    }

    function functionB() {
        functionC();
    }

    function functionC() {
        throw new Error('The error happened here!');
    }

    functionA();
}

function runDebugger(run: boolean) {
    if (!run) {
        return;
    }

    function calculateSum(max: any) {
        let total =0;
        for (let i = 0; i <= max; i++) {
            total += i;
            if (i === 3) {
                debugger;
            }
        }
        return total;
    }

    const result = calculateSum(5);
    console.log('The final result is: ', result);
}

function Start(run: boolean) {
    if (!run) {
        return;
    }

    runError(false);
    runErrorCallbackErrFirst(false);
    runErrorAsyncCallbackCatch(false);
    runErrorAsyncTryCatch(false);
    runStackTrace(false);
    runDebugger(false);
}

export {
    Start
}