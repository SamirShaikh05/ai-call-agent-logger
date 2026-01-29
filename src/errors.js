class ServiceError extends Error {}

class TransientError extends ServiceError {}
class PermanentError extends ServiceError {}

module.exports = { ServiceError, TransientError, PermanentError };
