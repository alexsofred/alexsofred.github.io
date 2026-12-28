document.documentElement.classList.add('js');
document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.nextElementSibling.textContent = button.dataset.done;
  } catch {
    getSelection().selectAllChildren(document.querySelector('.email'));
  }
});
