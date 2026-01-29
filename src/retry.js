const { TransientError } = require("./errors");
const config = require("./config");

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

async function retry(operation) {
  let delay = config.retry.initialDelay;

  for (let attempt = 1; attempt <= config.retry.maxRetries; attempt++) {
    try {
      return await operation();
    } catch (err) {
      if (!(err instanceof TransientError) || attempt === config.retry.maxRetries) {
        throw err;
      }
      await sleep(delay);
      delay *= config.retry.backoffMultiplier;
    }
  }
}

module.exports = retry;
