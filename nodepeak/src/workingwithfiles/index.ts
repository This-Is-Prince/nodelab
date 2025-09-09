function Start(run: boolean) {
    if (!run) {
        return;
    }

    console.log(process.cwd());
}


export {
    Start
}