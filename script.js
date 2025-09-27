  (function () {
      const input = document.getElementById('todoInput');
      const addBtn = document.getElementById('addTodoButton');
      const list = document.getElementById('todoList');

      function addTask() {
        const text = input.value.trim();
        if (!text) return;

        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.textContent = text;

        const btnWrap = document.createElement('div');
        btnWrap.className = 'btn-group btn-group-sm';

        const doneBtn = document.createElement('button');
        doneBtn.type = 'button';
        doneBtn.className = 'btn btn-outline-success';
        doneBtn.textContent = 'Done';
        doneBtn.addEventListener('click', () => {
          li.classList.toggle('text-decoration-line-through');
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-outline-danger';
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', () => li.remove());

        btnWrap.appendChild(doneBtn);
        btnWrap.appendChild(delBtn);
        li.appendChild(btnWrap);

        list.appendChild(li);
        input.value = '';
        input.focus();
      }

      addBtn.addEventListener('click', addTask);
      // allow Enter key to add
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addTask();
        }
      });
    })();