document.getElementById('loginButton').addEventListener('click', function () {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const responseMessage = document.getElementById('responseMessage');
    let errors = [];

    if (email === "") errors.push("Email is required.");
    if (!email.includes("@") || !email.includes(".")) errors.push("Invalid email format.");
    if (password === "") errors.push("Password is required.");

    if (errors.length > 0) {
        responseMessage.innerHTML = errors.join('<br>');
        responseMessage.style.color = 'red';
        return;
    }

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '../Controller/loginValidate.php', true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onload = function () {
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            if (response.status === "success") {
                responseMessage.innerHTML = response.message;
                responseMessage.style.color = 'green';

                setTimeout(() => {
                    window.location.href = response.redirect_url;
                }, 2000);
            } else {
                responseMessage.innerHTML = response.message;
                responseMessage.style.color = 'red';
            }
        } else {
            responseMessage.innerHTML = "An error occurred. Please try again.";
            responseMessage.style.color = 'red';
        }
    };

    const data = JSON.stringify({ email, password });
    xhr.send(data);
});
