(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const modal = document.getElementById("bookingModal");
  const form = document.getElementById("bookingForm");
  const formMessage = document.getElementById("formMessage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const projectInput = document.getElementById("project");
  const toast = document.getElementById("toast");
  let lastFocusedElement = null;
  let toastTimer = null;

  function closeMobileNav() {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".site-nav a").forEach(function (link) {
    link.addEventListener("click", closeMobileNav);
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  function openModal(type, item) {
    lastFocusedElement = document.activeElement;
    modalTitle.textContent = type;
    modalDesc.textContent = type === "空间预约"
      ? "请填写空间预约信息，工作人员将尽快确认可用时段。"
      : "请填写活动报名信息，工作人员将尽快与您联系。";
    projectInput.value = item || "";
    form.reset();
    projectInput.value = item || "";
    formMessage.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("userName").focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".open-modal").forEach(function (button) {
    button.addEventListener("click", function () {
      openModal(button.dataset.type || "预约服务", button.dataset.item || "");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (button) {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  function validateForm() {
    const requiredFields = [
      ["userName", "请填写姓名"],
      ["phone", "请填写手机号"],
      ["project", "请填写预约/报名项目"],
      ["date", "请选择日期"],
      ["timeSlot", "请选择时间段"]
    ];

    for (const field of requiredFields) {
      const input = document.getElementById(field[0]);
      if (!input.value.trim()) {
        input.focus();
        return field[1];
      }
    }

    const phone = document.getElementById("phone").value.trim();
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      document.getElementById("phone").focus();
      return "请输入正确的11位中国大陆手机号";
    }

    return "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const error = validateForm();
    if (error) {
      formMessage.textContent = error;
      return;
    }

    formMessage.textContent = "";
    closeModal();
    showToast("提交成功，工作人员将尽快与您联系");
  });
})();
