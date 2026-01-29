class CircuitBreaker {
    constructor(threshold, timeout) {
        this.failureCount = 0;
        this.threshold = threshold;
        this.timeout = timeout;
        this.state = "CLOSED";
        this.lastFailureTime = null;
    }

    async exec(fn) {
        if (this.state === "OPEN") {
            if (Date.now() - this.lastFailureTime > this.timeout) {
                this.state = "HALF_OPEN";
                console.log("Circuit HALF_OPEN - testing service");
            } else {
                throw new Error("Circuit OPEN - fail fast");
            }
        }

        if (this.state === "HALF_OPEN" && this.testing) {
            throw new Error("Circuit HALF_OPEN - already testing");
        }


        try {
            if (this.state === "HALF_OPEN") this.testing = true;

            const result = await fn();

            this.failureCount = 0;
            this.state = "CLOSED";
            this.testing = false;
            console.log("Circuit CLOSED - service healthy");

            return result;
        } catch (err) {
            this.testing = false;
            this.failureCount++;

            if (this.failureCount >= this.threshold) {
                this.state = "OPEN";
                this.lastFailureTime = Date.now();
                console.log("Circuit OPENED");
            }

            throw err;
        }

    }
}

module.exports = CircuitBreaker;
