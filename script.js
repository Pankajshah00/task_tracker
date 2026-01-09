function addTask() {
    var input = document.getElementById("taskInput");
    var taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    var li = document.createElement("li");

    var span = document.createElement("span");
    span.innerText = taskText + " (Pending)";

    var button = document.createElement("button");
    button.innerText = "Done";

    button.onclick = function () {
        span.innerText = taskText + " (Completed)";
        span.style.color = "green";
    };

    li.appendChild(span);
    li.appendChild(button);

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
