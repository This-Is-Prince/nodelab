const PENDING = "pending";
const FULFILLED = "fulfilled";
const REJECTED = "rejected";

class HyperPromise {
    constructor(executor) {
        this.state = PENDING;
        this.value = null;
        this.reason = null;

        this._onFulfilledCallbacks = [];
        this._onRejectedCallbacks = [];

        const resolve = (value) => {
            if (this.state === PENDING) {
                this.state = FULFILLED;
                this.value = value;

                this._onFulfilledCallbacks.forEach(callback => callback(this.value));
            }
        };
        
        const reject = (reason) => {
            if (this.state === PENDING) {
                this.state = REJECTED;
                this.reason = reason;

                this._onRejectedCallbacks.forEach(callback => callback(this.reason));
            }
        }
        
        try {
            executor(resolve, reject);
        } catch (error) {
            reject(error);
        }
    }

    then(onFulfilled, onRejected) {
        const promise2 = new HyperPromise((resolve, reject) => {
            const scheduleExecution = () => {
                setTimeout(() => {
                    try {
                        if (this.state === FULFILLED) {
                            if (!onFulfilled) {
                                resolve(this.value);
                            } else {
                                const result = onFulfilled(this.value);
                                resolve(result);
                            }
                        } else if (this.state === REJECTED) {
                            if (!onRejected) {
                                reject(this.reason);
                            } else {
                                const result = onRejected(this.reason);
                                resolve(result);
                            }
                        }
                    } catch (error) {
                        reject(error);
                    }
                }, 0);
            };

            if (this.state === PENDING) {
                this._onFulfilledCallbacks.push(scheduleExecution);
                this._onRejectedCallbacks.push(scheduleExecution);
            } else {
                scheduleExecution();
            };
        });

        return promise2;
    }
}
