let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Clock */

function updateClock(){

  const now = new Date();

  document.getElementById("currentTime")
  .innerText = now.toLocaleString();
}

setInterval(updateClock,1000);

updateClock();

/* Add */

function addTask(){

  const taskInput =
  document.getElementById("taskInput");

  const deadlineInput =
  document.getElementById("deadlineInput");

  const priorityInput =
  document.getElementById("priorityInput");

  const categoryInput =
  document.getElementById("categoryInput");

  if(taskInput.value.trim() === "") return;

  const task = {

    name: taskInput.value,

    deadline: deadlineInput.value,

    priority: priorityInput.value,

    category: categoryInput.value,

    completed:false
  };

  tasks.push(task);

  taskInput.value = "";
  deadlineInput.value = "";

  renderTasks();
}

/* Delete */

function deleteTask(index){

  tasks.splice(index,1);

  renderTasks();
}

/* Complete */

function toggleComplete(index){

  tasks[index].completed =
  !tasks[index].completed;

  renderTasks();
}

/* Search */

document.getElementById("searchInput")
.addEventListener("input", renderTasks);

document.getElementById("filterCategory")
.addEventListener("change", renderTasks);

/* Chart */

let chart;

function renderChart(completed,pending){

  const ctx =
  document.getElementById("taskChart");

  if(chart){
    chart.destroy();
  }

  chart = new Chart(ctx,{

    type:"doughnut",

    data:{

      labels:["Completed","Pending"],

      datasets:[{

        data:[completed,pending],

        backgroundColor:[
          "#22c55e",
          "#3b82f6"
        ],

        borderWidth:0
      }]
    },

    options:{
      plugins:{
        legend:{
          labels:{
            color:"white"
          }
        }
      }
    }
  });
}

/* Render */

function renderTasks(){

  const taskList =
  document.getElementById("taskList");

  taskList.innerHTML = "";

  const search =
  document.getElementById("searchInput")
  .value.toLowerCase();

  const filter =
  document.getElementById("filterCategory")
  .value;

  let completed = 0;

  const filteredTasks =
  tasks.filter(task=>{

    const matchesSearch =
    task.name.toLowerCase()
    .includes(search);

    const matchesCategory =
    filter === "All" ||
    task.category === filter;

    return matchesSearch &&
    matchesCategory;
  });

  filteredTasks.forEach((task,index)=>{

    if(task.completed) completed++;

    const taskDiv =
    document.createElement("div");

    taskDiv.classList.add("task-item");

    if(task.priority === "High"){
      taskDiv.classList.add("priority-high");
    }

    if(task.priority === "Medium"){
      taskDiv.classList.add("priority-medium");
    }

    if(task.priority === "Low"){
      taskDiv.classList.add("priority-low");
    }

    if(task.completed){
      taskDiv.classList.add("completed");
    }

    taskDiv.innerHTML = `

      <h3>${task.name}</h3>

      <p><strong>Deadline:</strong>
      ${task.deadline}</p >

      <p><strong>Priority:</strong>
      ${task.priority}</p >

      <p><strong>Category:</strong>
      ${task.category}</p >

      <div class="task-actions">

        <button
        class="complete-btn"
        onclick="toggleComplete(${tasks.indexOf(task)})">

        Complete

        </button>

        <button
        class="delete-btn"
        onclick="deleteTask(${tasks.indexOf(task)})">

        Delete

        </button>

      </div>
    `;

    taskList.appendChild(taskDiv);
  });

  const total = tasks.length;

  const pending = total - completed;

  const rate =
  total === 0
  ? 0
  : Math.round((completed/total)*100);

  document.getElementById("totalTasks")
  .innerText = total;

  document.getElementById("completedTasks")
  .innerText = completed;

  document.getElementById("pendingTasks")
  .innerText = pending;

  document.getElementById("completionRate")
  .innerText = rate + "%";

  document.getElementById("progressFill")
  .style.width = rate + "%";

  document.getElementById("progressText")
  .innerText = rate + "%";

  renderChart(completed,pending);

  saveTasks();
}

renderTasks();