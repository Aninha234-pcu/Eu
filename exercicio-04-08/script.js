const toggleBtn = document.getElementById('toggle-btn');
const infoDiv = document.getElementById('mais-info');


toggleBtn.addEventListener('click', () => {
    if (infoDiv.style.display === 'none' || infoDiv.style.display === '') {
        infoDiv.style.display = 'block';
        toggleBtn.textContent = 'Mostrar menos';
    } else {
        infoDiv.style.display = 'none';
        toggleBtn.textContent = 'Mostrar mais';
    }
});
