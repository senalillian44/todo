let tasks = [
    { text: "sample task 1", completed: false },
    { text: "sample task 2", completed: false }
];

function rendertasks() {
    const tasklist = document.getElementById('tasklist');
    tasklist.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.textContent = task.text;

        const completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? 'Undo' : 'Complete';

        completeBtn.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            rendertasks();
        };

        li.appendChild(completeBtn);
        tasklist.appendChild(li);
    });
}
