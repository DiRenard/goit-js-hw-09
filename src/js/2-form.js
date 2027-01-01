const STORAGE_KEY = 'feedback-form-state';

const formState = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');

const savedState = localStorage.getItem(STORAGE_KEY);

if (savedState) {
  try {
    const parsedState = JSON.parse(savedState);
    formState.email =
      typeof parsedState.email === 'string' ? parsedState.email.trim() : '';
    formState.message =
      typeof parsedState.message === 'string' ? parsedState.message.trim() : '';

    form.elements.email.value = formState.email;
    form.elements.message.value = formState.message;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.addEventListener('input', event => {
  if (!event.target.name) {
    return;
  }

  formState[event.target.name] = event.target.value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  if (!email || !message) {
    alert('Fill please all fields');
    return;
  }

  formState.email = email;
  formState.message = message;
  console.log({ ...formState });

  localStorage.removeItem(STORAGE_KEY);
  formState.email = '';
  formState.message = '';
  form.reset();
});
