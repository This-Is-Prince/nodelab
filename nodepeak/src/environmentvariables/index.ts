const port = process.env.PORT;
const environment = process.env.NODE_ENV;

function Start(run: boolean) {
    if (!run) {
        return;
    }

    console.log(`${port}, ${environment}, ${process.env.SHELL}`);
}

export {
    Start
}