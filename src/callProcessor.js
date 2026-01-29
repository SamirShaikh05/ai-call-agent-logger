const retry = require("./retry");
const CircuitBreaker = require("./circuitBreaker");
const config = require("./config");
const { elevenLabsCall } = require("./services");
const sendAlert = require("./alerts");
const logEvent = require("./logger");
const logToGoogleSheet = require("./googleSheetLogger");


const cb = new CircuitBreaker(
    config.circuitBreaker.failureThreshold,
    config.circuitBreaker.recoveryTimeout
);

async function processCall(contact) {
    try {
        console.log(`Calling ${contact} | Circuit: ${cb.state}`);

        await cb.exec(() => retry(elevenLabsCall));

        console.log(`Call successful for ${contact}\n`);
    } catch (err) {
        logEvent({
            service: "ElevenLabs",
            error: err.message,
            circuitState: cb.state
        });

        try {
            await logToGoogleSheet({
                service: "ElevenLabs",
                error: err.message,
                circuitState: cb.state,
                contact
            });
        } catch (sheetErr) {
            console.error("Google Sheets logging failed:", sheetErr.message);
        }

        sendAlert("telegram", `Call failed for ${contact}`);
        console.log(`Failed | Circuit: ${cb.state}`);
        console.log("Moving to next contact...\n");
    }
}

module.exports = processCall;
