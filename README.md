# Scheduling Jobs in Node.js

A Node.js and Express.js project demonstrating how to schedule and automate tasks using the `node-schedule` package. Learn how to execute jobs at specific dates and times, create recurring cron-based tasks, and automate backend processes.

![Node.js](https://img.shields.io/badge/Node.js-22+-green)
![Express](https://img.shields.io/badge/Express-5.x-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## Overview

This project demonstrates how to schedule tasks in Node.js applications using the `node-schedule` library.

It covers both one-time scheduled jobs and recurring cron-based jobs, making it ideal for learning task automation, reminders, notifications, report generation, and background processing.

---

## Features

* Express.js Server
* One-Time Scheduled Jobs
* Recurring Cron Jobs
* Background Task Automation
* Date-Based Scheduling
* Cron Expression Scheduling
* Environment Variable Configuration
* Beginner-Friendly Example

---

## Tech Stack

* Node.js
* Express.js
* node-schedule
* dotenv

---

## Project Structure

```text
scheduling-jobs-nodejs/
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/rahulraji18/scheduling-jobs-nodejs.git
cd scheduling-jobs-nodejs
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
```

---

## Running the Project

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

Expected Output:

```bash
Server running on port 3000
One-Time Job scheduled for 6/11/2026, 10:45:00 PM
```

---

## Available Routes

### Home Route

```http
GET /
```

Response:

```json
{
  "success": true,
  "message": "Node Schedule Demo Running 🚀"
}
```

---

## Scheduling Examples

### Recurring Job

Runs every 10 seconds.

```javascript
schedule.scheduleJob('*/10 * * * * *', () => {
  console.log('Running every 10 seconds');
});
```

---

### One-Time Job

Runs once after one minute.

```javascript
const runDate = new Date(Date.now() + 60 * 1000);

schedule.scheduleJob(runDate, () => {
  console.log('One-time job executed');
});
```

---

## Cron Expression Helper

Creating cron expressions manually can be difficult.

Use the following tool to generate and test cron schedules:

https://crontab.guru/

Example:

```text
*/10 * * * * *
```

Meaning:

```text
Run every 10 seconds
```

---

## Common Use Cases

* Email Notifications
* Reminder Systems
* Automated Reports
* Database Cleanup Tasks
* Scheduled Backups
* Data Synchronization
* Background Processing

---

## Learning Concepts Covered

### Job Scheduling

Executing tasks automatically at specified times without manual intervention.

### Cron Scheduling

Using cron expressions to define recurring schedules.

### One-Time Scheduling

Running a task once at a specific date and time.

### Background Jobs

Automating backend operations independently of user requests.

---

## Testing

Run the application and observe the terminal output.

Example:

```bash
[Recurring Job] Running at 10:00:10 PM
[Recurring Job] Running at 10:00:20 PM
[Recurring Job] Running at 10:00:30 PM

[One-Time Job] Executed at 10:01:00 PM
```

---

## What I Learned

Through this project I gained hands-on experience with:

* Node.js Scheduling
* Cron Expressions
* Task Automation
* Background Processing
* Express.js Integration
* Environment Variable Management

---

## Future Enhancements

* Email Scheduler
* SMS Notifications
* Reminder Application
* Database Scheduled Tasks
* Queue-Based Job Processing
* Dashboard for Managing Jobs
* Redis-Powered Distributed Scheduling

---

## Author

**Rahul Rajeevan**

GitHub: https://github.com/rahulraji18

LinkedIn: https://www.linkedin.com/in/rahul-rajeevan/

Repository: https://github.com/rahulraji18/scheduling-jobs-nodejs

---

## License

MIT License

Copyright (c) 2026 Rahul Rajeevan
# scheduling-jobs-nodejs
