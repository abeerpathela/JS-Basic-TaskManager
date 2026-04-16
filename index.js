document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById("task-input");
    const addTaskButton = document.getElementById("add-task-button");
    const taskList = document.querySelector(".tasks-list"); 
    const emptyImage = document.querySelector(".empty-image");
    const progress = document.querySelector(".statsNumber");
    //const progressBar = document.querySelector('.progress-bar');
    const resultProgress = document.querySelector(".progress");

    const NotemptyState = () => {
        emptyImage.style.display = taskList.children.length === 0 ? 'block' : 'none';
    };

    const updateProgress = () => {
        const totalTasks = taskList.children.length;
        const completedTasks = taskList.querySelectorAll(".checkbox:checked").length;
        resultProgress.style.width = totalTasks ? `${(completedTasks / totalTasks) * 100}%` : '0%';
        progress.textContent = `${completedTasks}/${totalTasks}`;
    };

    const addTask = (completed = false, text) => {
        const taskText = text || taskInput.value.trim();
        if (!taskText) return;

        const listItem = document.createElement("li");
        listItem.innerHTML = `
            <input type="checkbox" class="checkbox" ${completed ? 'checked' : ''}>
            <span class="task">${taskText}</span>
            <div class="EditAndDeleteButton">
                <button class="edit-button">🖊️</button>
                <button class="delete-button">🗑️</button>
            </div>
        `;

        listItem.querySelector(".delete-button").addEventListener('click', () => {
            listItem.remove();
            NotemptyState();
            updateProgress();
            saveTaskToLocalStorage();
        });

        const checkbox = listItem.querySelector(".checkbox");
        const editButton = listItem.querySelector(".edit-button");
        listItem.querySelector(".edit-button").addEventListener('click', () => {
            if (!checkbox.checked) {
                taskInput.value = listItem.querySelector('.task').textContent;
                listItem.remove();
                NotemptyState();
                updateProgress();
                saveTaskToLocalStorage();
            }
        });

        if (completed) {
            listItem.classList.add("completed");
            editButton.disabled = true;
            editButton.style.opacity = "0.5";
            editButton.style.pointerEvents = "none";
        }

        checkbox.addEventListener('change', () => {
            const isChecked = checkbox.checked;
            listItem.classList.toggle('completed', isChecked);
            editButton.disabled = isChecked;
            editButton.style.opacity = isChecked ? '0.5' : '1';
            editButton.style.pointerEvents = isChecked ? 'none' : 'auto';
            updateProgress();
            saveTaskToLocalStorage();
        });

        taskList.appendChild(listItem);
        taskInput.value = '';
        NotemptyState();
        updateProgress();
    };

    addTaskButton.addEventListener('click', (event) => {
        event.preventDefault();
        addTask();
    });

    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            addTask();
        }
    });
    loadTasksFromLocalStorage();

    // Initialize progress on page load
    updateProgress();
});