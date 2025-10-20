const form = document.getElementById('swapForm');
const emailInput = document.getElementById('mail');
const message = document.getElementById('message');
const error = document.getElementById('error-message');
const success = document.getElementById('success');
const submitBtn = document.getElementById('submit');

// Hover / Focus transitions
form.addEventListener('mouseenter', () => {
  document.body.style.backgroundColor = '#ffffff';
  form.classList.add('hovered');
});

form.addEventListener('mouseleave', () => {
  if (!form.matches(':focus-within  ')) {
    document.body.style.backgroundColor = 'hsl(185, 75%, 39%)';
    form.classList.remove('hovered');
  }
});

form.addEventListener('focusin', () => {
  document.body.style.backgroundColor = '#ffffff';
  form.classList.add('hovered');
});

form.addEventListener('focusout', (e) => {
  if (!form.contains(e.relatedTarget)) {
    document.body.style.backgroundColor = 'hsl(185, 75%, 39%)';
    form.classList.remove('hovered');
  }
});

// Form validation
form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (message.value.trim().length < 10) {
    error.style.opacity = '1'
    message.style.borderColor = 'red';
  } else {
    success.style.opacity ='1'
  }
});

// Optional reload delay
submitBtn.addEventListener('click', () => {
  setTimeout(() => location.reload(), 3000);
});
