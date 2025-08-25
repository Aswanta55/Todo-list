function addTask() {
      let taskInput = document.getElementById("taskInput");
      let task = taskInput.value.trim();

      if (task === "") {
        alert("Please enter a task");
        return;
      }

      let li = document.createElement("li");
      li.innerHTML = `
        <span class="task-text">${task}</span>
        <div class="icons">
          <i class="fa fa-pen" onclick="editTask(this)" title="Edit"></i>
          <i class="fa fa-trash" onclick="deleteTask(this)" title="Delete"></i>
        </div>
      `;
      document.getElementById("taskList").appendChild(li);
      taskInput.value = "";
    }

    function editTask(button) {
      let li = button.closest("li");
      let currentText = li.querySelector(".task-text").textContent;
      let newText = prompt("Edit your task:", currentText);
      if (newText) {
        li.querySelector(".task-text").textContent = newText;
      }
    }

    function deleteTask(button) {
      let li = button.closest("li");
      li.remove();
    }