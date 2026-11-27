function toggleNotifications() {
    document.getElementById("notificationBox")
        .classList.toggle("show");
}

function markAllRead() {

    const notifications =
        document.querySelectorAll(".notification");

    notifications.forEach(function(item) {
        item.classList.remove("unread");
    });

    document.getElementById("notificationCount")
        .innerText = "0";
}