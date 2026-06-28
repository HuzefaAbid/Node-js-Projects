# Node.js Core Projects Showcase

A collection of lightweight Node.js utility applications demonstrating core system APIs, including synchronous/asynchronous file system operations (`fs`), event-driven architecture (`events`), system resource queries (`os`), and custom HTTP networking (`http`).

---

## 📂 Projects Directory

### 1. File Handling Task Manager (`/File Handling`)
A CLI-based task manager that performs CRUD operations on a local JSON database.
* **Core APIs**: `fs.readFileSync`, `fs.writeFileSync`, `process.argv`
* **Features**:
  * Add a task from the terminal
  * List all tasks with 1-based indexing
  * Delete a task by index
  * Robust fallback handling when `tasks.json` does not exist yet

#### How to run:
```bash
# Navigate to the directory
cd "File Handling"

# Add a task
node FileHandling.js add "Learn Node.js"

# List all tasks
node FileHandling.js list

# Delete a task (index starts at 0)
node FileHandling.js delete 0
```

---

### 2. Custom Web Server (`/Custom Server`)
A vanilla HTTP server built from scratch without any external dependencies like Express. Serves static files and custom pages.
* **Core APIs**: `http.createServer`, `fs.readFile`, `path`
* **Features**:
  * Serves custom HTML web pages (`index.html`, `about-us.html`, `contact-us.html`)
  * Dynamic MIME type detection for CSS, JS, and Images
  * Custom styled 404 page fallback

#### How to run:
```bash
# Navigate to the directory
cd "Custom Server"

# Run the server
node server.js
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

### 3. Custom System Logger (`/Custom Logger`)
An event-driven logging application that monitors system metrics and writes structured activity logs.
* **Core APIs**: `events.EventEmitter`, `fs.appendFileSync`, `os.freemem`, `os.totalmem`
* **Features**:
  * Decoupled system event architecture using Node's `EventEmitter`
  * Logs current system RAM usage every 5 seconds
  * Formats logs with ISO timestamps in a persistent `logfile.txt` file

#### How to run:
```bash
# Navigate to the directory
cd "Custom Logger"

# Run the logger
node logger.js
```

---

## 🛠️ System Requirements
* [Node.js](https://nodejs.org/) (v16.0.0 or higher recommended)
* Standard Command Line Terminal (CMD, PowerShell, or Bash)
