const boxes = document.querySelectorAll('.box');

function animateBoxes() {
  boxes.forEach((box, index) => {
    setTimeout(() => {
      box.classList.add('active');
      setTimeout(() => box.classList.remove('active'), 700);
    }, index * 500);
  });
}

// Initial animation
animateBoxes();

// Loop every 4 seconds
setInterval(animateBoxes, 4000);
