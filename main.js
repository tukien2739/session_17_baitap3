const btnOpen = document.getElementById("btn-open");
const btnClose = document.getElementById("btn-close");
const modalOverlay = document.getElementById("modal-overlay");
const modalContent = document.getElementById("modal-content");

btnOpen.onclick = function () {
    modalOverlay.style.display = "flex";  
}
btnClose.onclick = function () {
    modalOverlay.style.display = "none";
}
modalOverlay.onclick = function() {
    modalOverlay.style.display = "none";
}
modalContent.onclick = function (event) {
    event.stopPropagation();
    
}