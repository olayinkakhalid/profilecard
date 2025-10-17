const now = new Date();
const milliseconds = now.getTime();

document.getElementById('time').textContent = now.toString();
document.getElementById('ms').textContent = milliseconds;