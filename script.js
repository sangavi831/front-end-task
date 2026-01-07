$(document).ready(function () {

// load task
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  // initially all filter will shown
  renderTasks('all');

  // add task
  $('#addTaskBtn').on('click', function () {
    const taskText = $('#taskInput').val().trim();
    if (taskText === '') return;
// creation of object literals
    const task = {
      id: Date.now(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(task);
    saveTasks();
    $('#taskInput').val('');
    renderTasks(getActiveFilter());
  });

  // applying function for filters like all/completed/pending
  function renderTasks(filter) {
    $('#taskList').empty();
    let filteredTasks = tasks;
      if (filter === 'completed') {
      filteredTasks = tasks.filter(t => t.completed);
    } else if (filter === 'pending') {
      filteredTasks = tasks.filter(t => !t.completed);
    }

    filteredTasks.forEach(task => {
// add task to list
      const li = $(`
        <li class="list-group-item d-flex justify-content-between align-items-start">

          <div>
            <div>
              <input type="checkbox"class="form-check-input me-2 task-check"${task.completed ? 'checked' : ''}>
              <span class="${task.completed ? 'text-decoration-line-through text-muted' : ''}">${task.text} </span>
            </div>
            <small class="text-muted"><i class="bi bi-clock"></i>${formatDate(task.createdAt)}</small>
          </div>
          <button class="btn btn-sm btn-danger delete-btn"><i class="bi bi-trash"></i></button>
        </li>
      `);
      li.find('.task-check').on('change', function () {
        task.completed = !task.completed;
        saveTasks();
        renderTasks(filter);
      });

  // deleye task
      li.find('.delete-btn').on('click', function () {
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
        renderTasks(filter);
      });

      $('#taskList').append(li);
    });

    updateStats();
  }

  // date formatting to readable format
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {day: '2-digit',month: 'short',year: 'numeric',hour: '2-digit',minute: '2-digit'});
  }
    $('.filter-btn').on('click', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');
    renderTasks(filter);
  });

// save task in locakl storage
  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }


  function getActiveFilter() {
    return $('.filter-btn.active').data('filter') || 'all';
  }

// update progress bar and cards
  function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    $('#totalCount').text(total);
    $('#completedCount').text(completed);
    $('#pendingCount').text(pending);

    let completedPercent = 0;
    let pendingPercent = 0;
    if (total > 0) {
      completedPercent = Math.round((completed / total) * 100);
      pendingPercent = Math.round((pending / total) * 100);
    }

    $('#completedProgress').css('width', completedPercent + '%').text(completedPercent + '%');
    $('#pendingProgress').css('width', pendingPercent + '%').text(pendingPercent + '%');
  }

});
