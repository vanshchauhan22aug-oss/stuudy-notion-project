const schedule = require("node-schedule");
const fetch = require("node-fetch");

const startCronJobs = () => {
  // every 14 minutes, ping own server so Render doesn't put it to sleep
  schedule.scheduleJob("*/14 * * * *", async () => {
    try {
      const url = process.env.RENDER_EXTERNAL_URL;
      if (!url) return; // skip on localhost
      const res = await fetch(url);
      console.log("Keep-alive ping:", res.status);
    } catch (err) {
      console.log("Keep-alive failed:", err.message);
    }
  });
};

module.exports = startCronJobs;