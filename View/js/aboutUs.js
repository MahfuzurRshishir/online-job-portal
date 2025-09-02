document.addEventListener('DOMContentLoaded', function () {
    const aboutContent = document.getElementById('aboutContent');

    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../Controller/aboutUsController.php', true);
    xhr.onload = function () {
        if (xhr.status === 200) {
            aboutContent.innerHTML = xhr.responseText;
        }
    };
    xhr.send();
});
