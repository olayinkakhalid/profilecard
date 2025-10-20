const form = document.getElementById('swapForm');
const emailInput = document.getElementById('mail');
const error = document.getElementById('error');
const success = document.getElementById('success');

// When hovering over form
form.addEventListener('mouseenter', () => {
    document.body.style.backgroundColor = '#ffffff';
    form.classList.add('hovered');
});

form.addEventListener('mouseleave', () => {
    // Only revert if no input is focused
    if (!form.matches(':focus-within')) {
        document.body.style.backgroundColor = 'hsl(185, 75%, 39%)';
        form.classList.remove('hovered');
    }
});

// When form (or any input) becomes active
form.addEventListener('focusin', () => {
    document.body.style.backgroundColor = '#ffffff';
    form.classList.add('hovered');
});

// When focus leaves form entirely
form.addEventListener('focusout', (e) => {
    // Check if focus left the whole form, not just one field
    if (!form.contains(e.relatedTarget)) {
        document.body.style.backgroundColor = 'hsl(185, 75%, 39%)';
        form.classList.remove('hovered');
    }
});

form.addEventListener('submit', (e) => {
    const text = message.value.trim();

    // Check if message too short
    if (text.length < 10) {
      e.preventDefault(); // stop form from submitting
      error.classList.add('visible'); // show the error
      message.style.borderColor = 'red'; // highlight textarea
      error.style.opacity = '1';
    } else {
      success.style.opacity ='1'; // success message should send
    } 
    
    document.getElementById('submit').addEventListener ('click', () =>{
        const sec = 3;
    
        setTimeout(()=>{
            location.reload();
        }, sec * 3000);
    });
});
