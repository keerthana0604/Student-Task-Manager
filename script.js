
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks()
{
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks()
{
    let list = document.getElementById("taskList");

    list.innerHTML = "";

    for(let i = 0; i < tasks.length; i++)
    {
        let li = document.createElement("li");

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tasks[i].completed;

        let span = document.createElement("span");
        span.textContent = tasks[i].name;

        if(tasks[i].completed)
        {
            span.style.textDecoration = "line-through";
        }

        check.onclick = function()
        {
            tasks[i].completed = check.checked;
            saveTasks();
            displayTasks();
        };

        let del = document.createElement("button");
        del.textContent = "Delete";

        del.onclick = function()
        {
            tasks.splice(i, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(del);

        list.appendChild(li);
    }
  updateStats();
}
function updateStats()
{
    let totalCount = tasks.length;

    let completedCount = 0;

    for(let i = 0; i < tasks.length; i++)
    {
        if(tasks[i].completed)
        {
            completedCount++;
        }
    }

    let pendingCount = totalCount - completedCount;

    document.getElementById("total").textContent = totalCount;

    document.getElementById("completed").textContent = completedCount;

    document.getElementById("pending").textContent = pendingCount;
}



function filterTasks(type)
{
    let list = document.getElementById("taskList");

    list.innerHTML = "";

    for(let i = 0; i < tasks.length; i++)
    {
        if(type === "all" ||
           (type === "pending" && !tasks[i].completed) ||
           (type === "completed" && tasks[i].completed))
        {
            let li = document.createElement("li");

            let check = document.createElement("input");
            check.type = "checkbox";
            check.checked = tasks[i].completed;

            let span = document.createElement("span");
            span.textContent = tasks[i].name;

            if(tasks[i].completed)
            {
                span.style.textDecoration = "line-through";
            }

            check.onclick = function()
            {
                tasks[i].completed = check.checked;
                saveTasks();
                filterTasks(type);
                updateStats();
            };

            let del = document.createElement("button");
            del.textContent = "Delete";

            del.onclick = function()
            {
                tasks.splice(i, 1);
                saveTasks();
                filterTasks(type);
                updateStats();
            };

            li.appendChild(check);
            li.appendChild(span);
            li.appendChild(del);

            list.appendChild(li);
        }
    }
}

function addTask()
{
    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    if(task === "")
    {
        alert("Please enter a task");
    }
    else
    {
        tasks.push({
            name: task,
            completed: false
        });

        saveTasks();
        input.value = "";
        displayTasks();
    }
}

displayTasks();
