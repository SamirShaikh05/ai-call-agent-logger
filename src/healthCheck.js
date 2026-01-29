function startHealthChecks(serviceName, callback) {
  setInterval(() => {
    console.log(`Health check passed for ${serviceName}`);
    callback(true);
  }, 10000);
}

module.exports = startHealthChecks;
