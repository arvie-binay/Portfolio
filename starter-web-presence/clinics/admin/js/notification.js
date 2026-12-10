const notifBtn = document.getElementById("notifBtn");
const notifDropdown = document.getElementById("notifDropdown");
const notifBadge = document.getElementById("notifBadge");
const notifSubtitle = document.getElementById("notifSubtitle");
const notifList = document.getElementById("notifList");
const markAllReadBtn = document.getElementById("markAllReadBtn");

function updateNotifCount() {
  const unreadCount = notifList.querySelectorAll('.notif-item.unread').length;
  notifBadge.textContent = unreadCount;
  notifBadge.style.display = unreadCount > 0 ? "" : "none";
  notifSubtitle.textContent =
    unreadCount > 0 ? `${unreadCount} unread alert${unreadCount === 1 ? "" : "s"}` : "All caught up";
}

notifBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (typeof profileDropdown !== "undefined" && profileDropdown) {
    profileDropdown.classList.remove("show");
  }
  const isOpen = notifDropdown.classList.toggle("show");
  notifBtn.setAttribute("aria-expanded", String(isOpen));
});

notifDropdown.addEventListener("click", (e) => {
  e.stopPropagation();
});

notifList.addEventListener("click", (e) => {
  const item = e.target.closest(".notif-item");
  if (!item) return;
  item.classList.remove("unread");
  item.setAttribute("data-read", "true");
  updateNotifCount();
});

markAllReadBtn.addEventListener("click", () => {
  notifList.querySelectorAll(".notif-item.unread").forEach((item) => {
    item.classList.remove("unread");
    item.setAttribute("data-read", "true");
  });
  updateNotifCount();
});

if (typeof profileBtn !== "undefined" && profileBtn) {
  profileBtn.addEventListener("click", () => {
    notifDropdown.classList.remove("show");
    notifBtn.setAttribute("aria-expanded", "false");
  });
}

document.addEventListener("click", () => {
  notifDropdown.classList.remove("show");
  notifBtn.setAttribute("aria-expanded", "false");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && notifDropdown.classList.contains("show")) {
    notifDropdown.classList.remove("show");
    notifBtn.setAttribute("aria-expanded", "false");
  }
});

updateNotifCount();