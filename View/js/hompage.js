document.addEventListener('DOMContentLoaded', function () {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', '../Controller/getNotifications.php', true);
    xhr.onload = function () {
        if (xhr.status === 200) {
            const notifications = JSON.parse(xhr.responseText);
            const notificationContainer = document.createElement('div');
            notificationContainer.className = 'notifications';
            notifications.forEach(notification => {
                const p = document.createElement('p');
                p.textContent = notification.message;
                notificationContainer.appendChild(p);
            });
            document.querySelector('.homepage-container').appendChild(notificationContainer);
        }
    };
    xhr.send();
});
