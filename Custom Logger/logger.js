const fs = require('fs');
const os = require('os');

const EventEmitter = require("events")

class Logger extends EventEmitter {
    log(message) {
        this.emit("message", message)
    }
}

const logger = new Logger();
const logFile = "./logfile.txt"

const logToFile = (message) => {
    const logMessage = `${new Date().toISOString()} - ${message} \n`
    fs.appendFileSync(logFile, logMessage);
}

logger.on("message", logToFile);

setInterval(() => {
    logger.log(`Current Memory Usage: ${(os.freemem / os.totalmem * 100).toFixed(2)}`)
}, 5000)

logger.log("Application has started")