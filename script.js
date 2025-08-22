function openForm(internshipName) {
    document.getElementById("formTitle").textContent = `Apply for ${internshipName}`;
    document.getElementById("applyForm").style.display = "block";
}

function closeForm() {
    document.getElementById("applyForm").style.display = "none";
}

// Close modal if user clicks outside the form
window.onclick = function(event) {
    let modal = document.getElementById("applyForm");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
