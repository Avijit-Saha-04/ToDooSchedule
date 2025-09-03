const inputBox = document.getElementById("input-box");
const dueDateInput = document.getElementById("due-date-input");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
        return;
    }
    
    let li = document.createElement("li");

    // Format the due date for display if one was entered
    let dueDateText = "";
    if (dueDateInput.value) {
        const dueDate = new Date(dueDateInput.value);
        dueDateText = `Due: ${dueDate.toLocaleString()}`;
    }

    // Create the HTML structure for the new task item
    li.innerHTML = `
        <div class="task-details">
            <p class="task-text">${inputBox.value}</p>
            <div class="timestamps">
                <small class="due-date">${dueDateText}</small>
                <small class="completion-date"></small>
            </div>
        </div>
        <span class="delete-btn">\u00d7</span>
    `;
    
    listContainer.appendChild(li);

    // Clear the input fields after adding the task
    inputBox.value = "";
    dueDateInput.value = "";
    saveData();
}

// Add a single event listener to the list for checking off or deleting tasks
listContainer.addEventListener("click", function(e) {
    const targetElement = e.target;
    const li = targetElement.closest('li');

    if (!li) return;

    if (targetElement.classList.contains('delete-btn')) {
        li.remove();
        saveData();
    } else {
        li.classList.toggle("checked");
        
        const completionDateEl = li.querySelector(".completion-date");
        if (li.classList.contains("checked")) {
            const completionDate = new Date();
            completionDateEl.textContent = `Completed: ${completionDate.toLocaleString()}`;
        } else {
            completionDateEl.textContent = "";
        }
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();
