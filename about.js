const boxes = document.querySelectorAll('.box');

  // Loop through each box, activating one after another
  boxes.forEach((box, index) => {
    setTimeout(() => {
      box.classList.add('active');
    }, index * 600); // delay each box by 0.6s
  });

  // Optional: reset after all animate
  setTimeout(() => {
    boxes.forEach(box => box.classList.remove('active'));
  }, boxes.length * 600 + 1000);


  function animateBoxes() {
  boxes.forEach((box, index) => {
    setTimeout(() => {
      box.classList.add('active');
      setTimeout(() => box.classList.remove('active'), 500); // remove after animation
    }, index * 800);
  });
}

// Run every few seconds
setInterval(animateBoxes, 4000);