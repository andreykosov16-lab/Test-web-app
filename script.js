const input = document.querySelector('#task_input');
const button = document.querySelector('#add_button');
const list = document.querySelector('#task_list');

button.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;

  const item = document.createElement('li');
  item.textContent = text;
  item.addEventListener('click', () => item.classList.toggle('done'));

  list.appendChild(item);
  input.value = '';
});