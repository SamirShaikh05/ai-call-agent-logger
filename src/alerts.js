function sendAlert(channel, message) {
  console.log(`[ALERT - ${channel.toUpperCase()}] ${message}`);
}

module.exports = sendAlert;
