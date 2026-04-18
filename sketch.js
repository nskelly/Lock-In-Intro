document.getElementById('done-btn').addEventListener('click', () => {
  const input = document.getElementById('task-input');
  const filled = input.value.trim().length > 0;

  if (!filled) {
    input.placeholder = 'Please enter at least one task!';
    input.focus();
    return;
  }

  const setup   = document.getElementById('setup-screen');
  const confirm = document.getElementById('confirm-screen');

  setup.classList.add('hidden');

  setTimeout(() => {
    confirm.classList.add('visible');
  }, 600);
});