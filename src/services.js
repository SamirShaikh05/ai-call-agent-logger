const { TransientError } = require("./errors");

let isElevenLabsHealthy = false;

// Simulated ElevenLabs API
async function elevenLabsCall() {
  if (!isElevenLabsHealthy) {
    throw new TransientError("503 Service Unavailable");
  }
  return "Audio generated";
}

// Simulate recovery after 20 seconds
setTimeout(() => {
  console.log("\n ElevenLabs recovered!\n");
  isElevenLabsHealthy = true;
}, 20000);

module.exports = { elevenLabsCall };

