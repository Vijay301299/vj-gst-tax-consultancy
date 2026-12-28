(() => {
  const config = window.VJ_SITE_CONFIG || {};
  // Only reveal the portrait when a usable file exists, including on cached loads.
  const portrait = document.querySelector(".profile-photo");
  if (portrait) {
    const showPortrait = () => { portrait.hidden = !portrait.naturalWidth; };
    portrait.addEventListener("load", showPortrait);
    portrait.addEventListener("error", () => { portrait.hidden = true; });
    if (portrait.complete) showPortrait();
  }

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  }));

  const money = value => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(value);

  function updateGST() {
    const entered = Math.max(0, Number(document.getElementById("amount")?.value || 0));
    const rate = Number(document.getElementById("gstRate")?.value || 0);
    const incl = document.getElementById("calcMode")?.value === "incl";
    const base = incl ? entered / (1 + rate) : entered;
    const tax = incl ? entered - base : entered * rate;
    document.getElementById("baseAmount").textContent = money(base);
    document.getElementById("gstAmount").textContent = money(tax);
    document.getElementById("halfAmount").textContent = money(tax / 2);
    document.getElementById("totalAmount").textContent = money(base + tax);
  }
  document.getElementById("amount")?.addEventListener("input", updateGST);
  document.getElementById("gstRate")?.addEventListener("change", updateGST);
  document.getElementById("calcMode")?.addEventListener("change", updateGST);
  updateGST();

  const phoneEl = document.getElementById("contactPhone");
  const emailEl = document.getElementById("contactEmail");
  const waLink = document.getElementById("floatingWhatsapp");
  const phone = config.phoneDisplay?.trim();
  const email = config.email?.trim();
  if (phoneEl && /^\+?[0-9 ]{8,20}$/.test(phone)) {
    phoneEl.textContent = phone;
    phoneEl.href = "tel:" + phone.replace(/ /g, "");
  }
  if (emailEl && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailEl.textContent = email;
    emailEl.href = "mailto:" + email;
  }
  if (waLink && /^\d{8,15}$/.test(config.whatsappNumber)) {
    waLink.href = "https://wa.me/" + config.whatsappNumber;
  }

  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      const select = document.getElementById("clientService");
      if (select) select.value = link.dataset.service;
    });
  });

  const form = document.getElementById("enquiryForm");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const status = document.getElementById("formStatus");
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello VJ GST & Tax Consultancy,",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Details: ${data.get("message") || "Not provided"}`
    ].join("\n");
    const url = `${waLink.href}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    status.textContent = "Your WhatsApp message is ready. Please review and send it in WhatsApp.";
  });

  // Prevent a native form submission from putting contact details in the page URL.
  if (form && waLink) form.querySelector(".form-submit").disabled = false;

  document.getElementById("year").textContent = new Date().getFullYear();
})();
