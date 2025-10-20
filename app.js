const now = new Date();
const milliseconds = now.getTime();

document.getElementById('time').textContent = now.toString();
document.getElementById('ms').textContent = milliseconds;

document.getElementById("btn").onclick = () => {
  window.location.href = "contact.html";
};


document.getElementById("btnn").onclick = () => {
  window.location.href = "about.html";
};
