(function initNotifDropdown() {
    const notifBtn = document.getElementById("notifBtn");
    const notifDropdown = document.getElementById("notifDropdown");
    const notifBadge =
      document.getElementById("notifBadge") || document.getElementById("lowStockBadge");
    const notifSubtitle = document.getElementById("notifSubtitle");
    const notifList = document.getElementById("notifList");
    const markAllReadBtn = document.getElementById("markAllReadBtn");
  
    if (!notifBtn || !notifDropdown || !notifList) return;
  
    function updateNotifCount(syncBadge = false) {
      const unreadCount = notifList.querySelectorAll(".notif-item.unread").length;
  
      if (notifSubtitle) {
        notifSubtitle.textContent =
          unreadCount > 0 ? `${unreadCount} unread alert${unreadCount === 1 ? "" : "s"}` : "All caught up";
      }
  
      if (notifBadge && (syncBadge || notifBadge.id === "notifBadge")) {
        notifBadge.textContent = unreadCount;
        notifBadge.style.display = unreadCount > 0 ? "" : "none";
      }
    }
  
    function closeNotifDropdown() {
      notifDropdown.classList.remove("show");
      notifBtn.setAttribute("aria-expanded", "false");
    }
  
    notifBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const profileDrop = document.getElementById("profileDropdown");
      if (profileDrop) {
        profileDrop.classList.remove("show");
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
      updateNotifCount(true);
    });
  
    if (markAllReadBtn) {
      markAllReadBtn.addEventListener("click", () => {
        notifList.querySelectorAll(".notif-item.unread").forEach((item) => {
          item.classList.remove("unread");
          item.setAttribute("data-read", "true");
        });
        updateNotifCount(true);
      });
    }
  
    const profileBtnEl = document.getElementById("profileBtn");
    if (profileBtnEl) {
      profileBtnEl.addEventListener("click", closeNotifDropdown);
    }
  
    document.addEventListener("click", closeNotifDropdown);
  
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && notifDropdown.classList.contains("show")) {
        closeNotifDropdown();
      }
    });
  
    updateNotifCount(false);
  })();