function bigBlockingCalculation() {
    let sum = 0;

    for (let i = 0; i < 5e9; i++) {
        sum += 1;
    }

    return sum;
}

process.on('message', (msg) => {
    if (msg === "start") {
        const result = bigBlockingCalculation();
        process.send?.(result);
    }
});