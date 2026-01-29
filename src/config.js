module.exports = {
  retry: {
    initialDelay: 5000,
    maxRetries: 3,
    backoffMultiplier: 2
  },

circuitBreaker: {
  failureThreshold: 1,
  recoveryTimeout: 15000
},

  alerts: {
    email: true,
    telegram: true,
    webhook: true
  }
};
