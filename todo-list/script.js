document.addEventListener('DOMContentLoaded', function() {
    const todoInput = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    const todoTableBody = document.getElementById('todoTableBody');

    let todos = [];

    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    function renderTodos() {
        todoTableBody.innerHTML = '';

        todos.forEach(function(todo, index) {
            const tr = document.createElement('tr');

            // 체크박스
            const checkboxTd = document.createElement('td');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'form-check-input';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', function() {
                toggleComplete(index);
            });
            checkboxTd.appendChild(checkbox);

            // 할일 텍스트
            const textTd = document.createElement('td');
            textTd.className = 'todo-text';
            if (todo.completed) {
                textTd.classList.add('completed');
            }
            textTd.textContent = todo.text;

            // 등록일자
            const dateTd = document.createElement('td');
            dateTd.textContent = todo.date;

            // 완료 버튼
            const completeTd = document.createElement('td');
            const completeBtn = document.createElement('button');
            completeBtn.className = todo.completed ? 'btn btn-secondary btn-sm btn-complete' : 'btn btn-success btn-sm btn-complete';
            completeBtn.textContent = todo.completed ? '취소' : '완료';
            completeBtn.addEventListener('click', function() {
                toggleComplete(index);
            });
            completeTd.appendChild(completeBtn);

            // 삭제 버튼
            const deleteTd = document.createElement('td');
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-danger btn-sm btn-delete';
            deleteBtn.textContent = '삭제';
            deleteBtn.addEventListener('click', function() {
                deleteTodo(index);
            });
            deleteTd.appendChild(deleteBtn);

            tr.appendChild(checkboxTd);
            tr.appendChild(textTd);
            tr.appendChild(dateTd);
            tr.appendChild(completeTd);
            tr.appendChild(deleteTd);

            todoTableBody.appendChild(tr);
        });
    }

    function addTodo() {
        const text = todoInput.value.trim();

        if (text === '') {
            alert('할일을 입력해주세요.');
            return;
        }

        const newTodo = {
            text: text,
            date: formatDate(new Date()),
            completed: false
        };

        todos.push(newTodo);
        todoInput.value = '';
        renderTodos();
    }

    function toggleComplete(index) {
        todos[index].completed = !todos[index].completed;
        renderTodos();
    }

    function deleteTodo(index) {
        todos.splice(index, 1);
        renderTodos();
    }

    addBtn.addEventListener('click', addTodo);

    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
});
