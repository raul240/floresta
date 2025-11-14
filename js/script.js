const button = document.getElementById("awakenButton");
const input = document.getElementById("druidNameInput");
const response = document.getElementById("forestResponse");

button.addEventListener("click", () => {
    const name = input.value.trim();

    response.textContent = "A floresta ouviu seu chamado, druida " + name + ". A escuridão se agita…";
    response.classList.add("awakened");
});
