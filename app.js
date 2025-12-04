const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-button');
const lists = document.querySelectorAll('li');
const checkbox = document.querySelector('.checkbox');

let isChecked = false;




addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskText = input.value.trim();

    if (taskText !== '') {
        const todoList = document.getElementById('todo-list');
        const li = document.createElement('li');
        
        li.innerHTML = `
            <div>
                <img src="images/unchecked.png" class="checkbox">
                ${taskText}
            </div>
            <button class="delete-btn">Delete</button>
        `;
        
        todoList.appendChild(li);
        input.value = '';
    } else {
        alert("You must write SOMETHING!!")
    }
}

function toggleComplete(elem) {
    elem.classList.toggle('checked');
}

function deleteTask(elem) {
    elem.remove();
}


lists.forEach((li) => {
    li.addEventListener('click', (event) => {
        console.log(event.target);
        if (event.target === "button") {
            deleteTask(li);
        } else {
            if (isChecked === false) {
                checkbox.src = "images/unchecked.png";
                isChecked = true;
            } else if (isChecked === true) {
                checkbox.src = "images/checked.png";
                isChecked = false;
            }
            toggleComplete(li);
        }
    });
});
