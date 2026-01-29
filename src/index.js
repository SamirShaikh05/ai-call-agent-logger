require("dotenv").config();
const processCall = require("./callProcessor");

const queue = ["User A", "User B", "User C", "User D", "User E"];

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

(async () => {
  for (const contact of queue) {
    await processCall(contact);
    await sleep(6000); // wait between calls
  }
})();

