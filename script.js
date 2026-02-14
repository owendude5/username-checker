function goToPage() {
    const username = document.getElementById("username").value;
    const errorMessage = document.getElementById("error-message");
    const container = document.getElementById("container");

    if (username.trim() === "") {
        showError("Error: Please enter a username!");
        return;
    }

    if (username.includes(" ")) {
        showError("Error: Username cannot contain spaces!");
        return;
    }

    // Save username in browser storage
    localStorage.setItem("username", username);

    // Go to page 2
    window.location.href = "page2.html";
}

function showError(message) {
    const errorMessage = document.getElementById("error-message");
    const container = document.getElementById("container");

    errorMessage.textContent = message;
    errorMessage.style.color = "red";

    container.classList.add("shake");

    setTimeout(() => {
        container.classList.remove("shake");
    }, 300);
}