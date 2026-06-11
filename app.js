require('dotenv').config();
const express = require('express');
const schedule = require('node-schedule');

const app = express();

// Home route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Node Schedule Demo Running!',
  });
});

// Recurring Job --- Runs every 10 seconds
schedule.scheduleJob('*/10 * * * * *', () => {
  console.log(
    `[Recurring Job] Running at ${new Date().toLocaleString()}`
  );
});

// One-Time Job --- Runs 1 minute after server starts
const runDate = new Date(Date.now() + 60 * 1000);

schedule.scheduleJob(runDate, () => {
  console.log(
    `[One-Time Job] Executed at ${new Date().toLocaleString()}`
  );
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.info(`Server running on ${PORT}`)
  console.log(
    `One-Time Job scheduled for ${runDate.toLocaleString()}`
  );
});