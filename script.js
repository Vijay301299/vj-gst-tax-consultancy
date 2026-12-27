(() => {
  const config = window.VJ_SITE_CONFIG || {};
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

  const phone = (config.phoneDisplay || "").trim();
  const email = (config.email || "").trim();
  const isConfiguredPhone = config.whatsappNumber && !/X{3,}|YOUR|PLACEHOLDER/i.test(config.whatsappNumber);
  const isConfiguredEmail = email && !/example\.com|YOUR|PLACEHOLDER/i.test(email);
  const phoneEl = document.getElementById("contactPhone");
  const emailEl = document.getElementById("contactEmail");
  if (phoneEl && phone && !/X{3,}|YOUR|PLACEHOLDER/i.test(phone)) phoneEl.textContent = phone;
  if (emailEl && isConfiguredEmail) emailEl.textContent = email;

  const waLink = document.getElementById("floatingWhatsapp");
  if (waLink && isConfiguredPhone) {
    waLink.href = `https://wa.me/${config.whatsappNumber}`;
    waLink.style.display = "grid";
  } else if (waLink) {
    waLink.style.display = "none";
  }

  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      const select = document.getElementById("clientService");
      if (select) select.value = link.dataset.service;
    });
  });

  document.getElementById("enquiryForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const status = document.getElementById("formStatus");
    if (!isConfiguredPhone) {
      status.textContent = "Please configure your WhatsApp number in config.js before using the enquiry form.";
      return;
    }
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello VJ GST & Tax Consultancy,",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Details: ${data.get("message") || "Not provided"}`
    ].join("\n");
    const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    status.textContent = "Your WhatsApp message is ready. Please review and send it in WhatsApp.";
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
