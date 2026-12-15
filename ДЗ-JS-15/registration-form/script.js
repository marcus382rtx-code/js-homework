const form = document.getElementById("regForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");
const agreeInput = document.getElementById("agree");
const showBtn = document.getElementById("showBtn");
const clearBtn = document.getElementById("clearBtn");
const success = document.getElementById("success");

function showError(input, message) {
    document.getElementById(input.id + "Error").textContent = message;
    input.classList.remove("valid");
    input.classList.add("invalid");
}

function showValid(input) {
    document.getElementById(input.id + "Error").textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
}

function checkName() {
    const value = nameInput.value.trim();

    if (value === "") {
        showError(nameInput, "Введіть ім'я");
        return false;
    }
    if (value.length < 2) {
        showError(nameInput, "Ім'я повинно мати щонайменше 2 символи");
        return false;
    }
    showValid(nameInput);
    return true;
}

function checkEmail() {
    const value = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        showError(emailInput, "Введіть email");
        return false;
    }
    if (!pattern.test(value)) {
        showError(emailInput, "Неправильний формат email");
        return false;
    }
    showValid(emailInput);
    return true;
}

function checkPassword() {
    const value = passwordInput.value;

    if (value === "") {
        showError(passwordInput, "Введіть пароль");
        return false;
    }
    if (value.length < 6) {
        showError(passwordInput, "Пароль повинен мати щонайменше 6 символів");
        return false;
    }
    showValid(passwordInput);
    return true;
}

function checkConfirm() {
    const value = confirmInput.value;

    if (value === "") {
        showError(confirmInput, "Повторіть пароль");
        return false;
    }
    if (value !== passwordInput.value) {
        showError(confirmInput, "Паролі не збігаються");
        return false;
    }
    showValid(confirmInput);
    return true;
}

function checkAgree() {
    const error = document.getElementById("agreeError");

    if (!agreeInput.checked) {
        error.textContent = "Потрібно погодитись з умовами";
        return false;
    }
    error.textContent = "";
    return true;
}

nameInput.addEventListener("input", checkName);
nameInput.addEventListener("blur", checkName);

emailInput.addEventListener("input", checkEmail);
emailInput.addEventListener("blur", checkEmail);

passwordInput.addEventListener("input", function () {
    checkPassword();
    if (confirmInput.value !== "") {
        checkConfirm();
    }
});
passwordInput.addEventListener("blur", checkPassword);

confirmInput.addEventListener("input", checkConfirm);
confirmInput.addEventListener("blur", checkConfirm);

agreeInput.addEventListener("change", checkAgree);

showBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        showBtn.textContent = "Сховати пароль";
    } else {
        passwordInput.type = "password";
        showBtn.textContent = "Показати пароль";
    }
});

form.addEventListener("submit", function (event) {
    const nameOk = checkName();
    const emailOk = checkEmail();
    const passwordOk = checkPassword();
    const confirmOk = checkConfirm();
    const agreeOk = checkAgree();

    event.preventDefault();

    if (nameOk && emailOk && passwordOk && confirmOk && agreeOk) {
        success.textContent = "Форму успішно заповнено!";
    } else {
        success.textContent = "";
    }
});

clearBtn.addEventListener("click", function () {
    form.reset();

    const inputs = [nameInput, emailInput, passwordInput, confirmInput];
    for (const input of inputs) {
        input.classList.remove("valid", "invalid");
        document.getElementById(input.id + "Error").textContent = "";
    }

    document.getElementById("agreeError").textContent = "";
    passwordInput.type = "password";
    showBtn.textContent = "Показати пароль";
    success.textContent = "";
});
