const form = document.querySelector(".login-form");

function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const email = formData.get("email").trim();
    const password = formData.get("password").trim();

    if (email === "" || password === "") {
        alert("All form fields must be filled in");
        return;
    }

    const user = {
        email,
        password
    };

    console.log(user);

    event.currentTarget.reset();
}

form.addEventListener("submit", handleSubmit);