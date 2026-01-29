const fs = require("fs");

function logEvent(data) {
  fs.appendFileSync("logs/app.log", JSON.stringify({
    timestamp: new Date().toISOString(),
    ...data
  }) + "\n");
}

module.exports = logEvent;
