const fs = require("fs");
const filePath = "./tasks.json"

const loadTasks = () => {
    try {
        const tasks = fs.readFileSync(filePath);
        const dataJSON = tasks.toString();
        return JSON.parse(dataJSON);
    } catch (error) {
        return [];
    }
}

const saveTask = (tasks) => {
    try {
        fs.writeFileSync(filePath, tasks);
        console.log("File Saved Successfully");
    } catch (error) {
        console.log(error);
    }
}

const addTask = (task) => {
    const tasks = loadTasks();
    tasks.push({ task });
    const dataJSON = JSON.stringify(tasks)
    saveTask(dataJSON);
}

const listTasks = () => {
    const tasks = loadTasks();
    tasks.forEach((task, index) => console.log(`${index + 1} - ${task.task}`));
}

const deleteTask = (index) => {
    const tasks = loadTasks();
    if (tasks.length > 0 && index >= 0 && index < tasks.length) {
        tasks.splice(index, 1);
        const dataJSON = JSON.stringify(tasks)
        saveTask(dataJSON);
    } else {
        console.log("Invalid Index");
    }
}

const command = process.argv[2];
const argument = process.argv[3];

if (command === "add") {
    addTask(argument);
} else if (command === "list") {
    listTasks();
} else if (command === "delete") {
    deleteTask(argument);
} else {
    console.log("Command Not Found!");
}