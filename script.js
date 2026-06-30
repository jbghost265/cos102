const welcomeButton = document.getElementById("welcomeBtn");

if (welcomeButton) {
    welcomeButton.addEventListener("click", function () {
        alert("Welcome to my academic portfolio! Explore my projects, skills, and academic planner.");
    });
}

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function showProjectMessage(projectName) {
    alert("More details about the " + projectName + " project will be coming soon!");
}

if (addTaskBtn) {
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTaskBtn.click();
    }
});
    addTaskBtn.addEventListener("click", function () {
        const task = taskInput.value;
        if (task === "") {
            alert("Please enter a task.");
            return;
        }
const li = document.createElement("li");

// Task text
const taskText = document.createElement("span");
taskText.textContent = task;

// Complete button
const completeBtn = document.createElement("button");
completeBtn.textContent = "✔";
completeBtn.className = "completeBtn";
completeBtn.addEventListener("click", function () {

taskText.style.textDecoration = "line-through";
taskText.style.color = "#888";
taskText.style.fontStyle = "bold";
completeBtn.disabled = true;

});

// Delete button
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "🗑️";
deleteBtn.className = "deleteBtn";
deleteBtn.addEventListener("click", function () {
        li.remove();
});

// Add everything into the list item
li.appendChild(taskText);
li.appendChild(completeBtn);
li.appendChild(deleteBtn);

// Add the list item to the page
taskList.appendChild(li);
        taskInput.value = "";
    });
}

// Live clock
const clock = document.getElementById("clock");
if (clock) {
    function updateClock() {
        const now = new Date();
        clock.textContent = now.toLocaleTimeString();
    }
    updateClock();
    setInterval(updateClock, 1000);
}

//Top Button
const topBtn = document.getElementById("topBtn");
if(topBtn){
window.addEventListener("scroll",function(){
if(document.documentElement.scrollTop>200){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}
});
topBtn.addEventListener("click",function(){
window.scrollTo({
top:0,
behavior:"smooth"
});
});
}
const typing=document.getElementById("typing");
if(typing){
const text="Hello! My name is Jafar Abdulwaheed. Welcome to my academic portfolio.";
let i=0;
function type(){
if(i<text.length){
typing.textContent+=text.charAt(i);
i++;
setTimeout(type,40);
}
}
type();
}