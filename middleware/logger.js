const fs = require('fs');
const path = require('path');

const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const route = req.url;

    const logEntry = `[${timestamp}] ${method} ${route}\n`;

    // Print to terminal
    console.log(logEntry);

    // Save to log file
    fs.appendFile(
        path.join(__dirname, '../logs.txt'),
        logEntry,
        (err) => { if (err) console.log('Log error:', err); }
    );

    next(); // move to next middleware
};

module.exports = logger;