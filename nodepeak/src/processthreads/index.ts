import { ChildProcess } from "node:child_process";

function ProcessInfo(run: boolean) {
    if (!run) {
        return;
    }

    console.log(`Process ID (PID): ${process.pid}`);
    console.log(`Current Working Directory: ${process.cwd()}`);
    console.log(`Command-line arguments: ${process.argv}`);

    process.on('exit', (code) => {
        console.log(`About to exist with code: ${code}`);
    });

    if (process.argv[2] === 'exit') {
        console.log(`Exiting gracefully...`);
        process.exit(0);
    }

    console.log('Script is running...');
}

function ProductionProcessManager(run: boolean) {
    if (!run) {
        return;
    }
}

function BasicWebServer(run: boolean) {
    if (!run) {
        return;
    }

    const pid = process.pid;

    const http: typeof import('http') = require('http');

    http.createServer((req, res) => {
        console.log('New Log');
        res.end(`Handled by process ${pid}`);
    }).listen(8080, () => {
        console.log(`Started process ${pid}`);
    });

}

function ProcessFork(run: boolean) {
    if (!run) {
        return;
    }

    const { fork }: typeof import('child_process') = require('child_process');
    console.log('Main process started.');

    const child = fork('./dist/processthreads/heavy-computation.js');

    child.on('message', (sum) => {
        console.log(`Result from child process: ${sum}`);
        child.kill();
    });

    child.send('start');
    console.log('Sent message to child. Main process is NOT blocked.');
}

function Start(run: boolean) {
    if (!run) {
        return;
    }

    ProcessInfo(false);
    ProductionProcessManager(false);
    BasicWebServer(false);
    ProcessFork(true);
}

export {
    Start
}