const title = document.getElementById("title");
const changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", function () {
    title.textContent = "Текст успішно змінено!";
    title.style.color = "#c0392b";
    title.style.fontSize = "30px";
});

const nameInput = document.getElementById("nameInput");
const helloBtn = document.getElementById("helloBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");

helloBtn.addEventListener("click", function () {
    const name = nameInput.value.trim();

    if (name === "") {
        result.textContent = "Помилка: введіть ім'я!";
        result.style.color = "red";
    } else {
        result.textContent = "Привіт, " + name + "!";
        result.style.color = "green";
    }
});

clearBtn.addEventListener("click", function () {
    nameInput.value = "";
    result.textContent = "";
});
