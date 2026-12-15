(function () {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const storeKey = "msuHubServicesV1";
  const clone = (x) => JSON.parse(JSON.stringify(x));
  function getServices() {
    try {
      const v = localStorage.getItem(storeKey);
      return v ? JSON.parse(v) : clone(window.HUB_SEED);
    } catch (e) {
      return clone(window.HUB_SEED);
    }
  }
  function saveServices(v) {
    localStorage.setItem(storeKey, JSON.stringify(v));
  }
  window.Hub = { getServices, saveServices, storeKey };
  function icon(name) {
    return `<i data-lucide="${name || "file-text"}"></i>`;
  }
  function refreshIcons() {
    if (window.lucide) lucide.createIcons();
  }
  function mountShell() {
    const header = $("#siteHeader");
    if (header)
      header.innerHTML = `
    <nav class="navbar navbar-expand-lg sticky-top">
        <div class="container">
            <div class="navbar-brand d-flex align-items-center gap-2">
                <img class="brand-logo flex-shrink-0" src="assets/img/Logo.png" alt="MSU">
                <span class="brand-copy">
                    <span class="brand-name d-block">ศูนย์รวมคู่มือและบริการงานทะเบียน</span>
                    <span class="brand-sub">มหาวิทยาลัยมหาสารคาม (Mahasarakham University)</span>
                </span>
            </div>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
                data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="เปิดหรือปิดเมนู">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="mainNav">
                    <ul class="navbar-nav ms-auto align-items-lg-center">
                        <li class="nav-item">
                            <a class="nav-link text-decoration-none" href="index.html">${icon("house")}<span>หน้าแรก</span></a></li>
                        <li class="nav-item">
                            <a class="nav-link text-decoration-none" href="services.html">${icon("book-open-text")}
                            <span>บริการทั้งหมด</span></a></li>
                        <li class="nav-item"><a class="nav-link text-decoration-none" href="wizard.html">${icon("sparkles")}
                            <span>ช่วยแนะนำบริการ</span></a></li>
                        <li class="nav-item">
                            <a class="nav-link text-decoration-none" href="updates.html">${icon("calendar-days")}
                            <span>ข่าวและกำหนดการ</span></a></li>
                        <li class="nav-item"><a class="nav-link text-decoration-none" href="faq.html">${icon("circle-help")}
                            <span>คำถามที่พบบ่อย</span></a></li></ul>
        </div>
        <div class="header-accent" aria-hidden="true"></div></div></nav>`;
    const footer = $("#siteFooter");
    if (footer)
      footer.innerHTML = `<footer class="footer"><div class="container"><div class="row g-4"><div class="col-md-6"><div class="d-flex align-items-center gap-3 mb-3"><img class="footer-logo" src="assets/img/Logo.png" alt="MSU"><strong>ศูนย์รวมคู่มือและบริการงานทะเบียน</strong></div><p class="footer-muted mb-2">คู่มือ ขั้นตอน และช่องทางบริการด้านทะเบียน</p><p class="footer-muted">มหาวิทยาลัยมหาสารคาม</p></div><div class="col-6 col-md-3"><strong>เมนูหลัก</strong><div class="d-grid gap-2 mt-2 footer-muted"><a href="services.html">บริการทั้งหมด</a><a href="wizard.html">ช่วยแนะนำบริการ</a><a href="faq.html">คำถามที่พบบ่อย</a></div></div><div class="col-6 col-md-3"><strong>เว็บไซต์ที่เกี่ยวข้อง</strong><div class="d-grid gap-2 mt-2 footer-muted"><a href="https://regpr.msu.ac.th/" target="_blank" rel="noopener">กองทะเบียนและประมวลผล</a><a href="https://reg.msu.ac.th/" target="_blank" rel="noopener">ระบบบริการการศึกษา REG</a><a href="https://www.msu.ac.th/" target="_blank" rel="noopener">มหาวิทยาลัยมหาสารคาม</a></div></div></div><hr class="border-secondary my-4"><div class="d-flex flex-wrap justify-content-between gap-2 footer-muted"><span>© 2569 ศูนย์รวมคู่มือและบริการงานทะเบียน — Prototype</span><span>ข้อมูลตัวอย่างเพื่อการออกแบบ ไม่ใช่ระบบบริการจริง</span></div></div></footer>`;
    $$(".nav-link").forEach((a) => {
      if (a.getAttribute("href") === location.pathname.split("/").pop())
        a.classList.add("active");
    });
    refreshIcons();
  }
  function serviceCard(s) {
    return `<article class="service-card"><div class="d-flex justify-content-between align-items-start"><span class="icon-box">${icon(s.icon)}</span><span class="tag tag-yellow">${s.category}</span></div><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p><div class="d-flex justify-content-between align-items-center gap-2"><span class="small-muted">${esc(s.duration || "ดูรายละเอียด")}</span><a class="btn btn-sm btn-outline-dark rounded-pill" href="service-detail.html?id=${encodeURIComponent(s.id)}">ดูรายละเอียด ${icon("arrow-up-right")}</a></div></article>`;
  }
  function esc(v) {
    return String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  function renderHome() {
    const services = getServices().filter((s) => s.status === "published");
    const popular = services.filter((s) => s.popular).slice(0, 4);
    const grid = $("#popularServices");
    if (grid)
      grid.innerHTML = popular
        .map((s) => `<div class="col-md-6 col-xl-3">${serviceCard(s)}</div>`)
        .join("");
    const cats = $("#homeCategories");
    if (cats)
      cats.innerHTML = window.HUB_CATEGORIES.slice(1, 7)
        .map(
          (c, i) =>
            `<div class="col-6 col-md-4 col-lg-2"><a href="services.html?category=${encodeURIComponent(c)}" class="category-tile"><span class="icon-box">${icon(["file-text", "book-open", "clipboard-list", "calendar-days", "graduation-cap", "wallet"][i])}</span><span class="fw-semibold small">${c}</span></a></div>`,
        )
        .join("");
    const form = $("#homeSearch");
    if (form)
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        location.href =
          "services.html?q=" + encodeURIComponent($("#homeQuery").value.trim());
      });
    refreshIcons();
  }
  function renderServices() {
    const list = $("#serviceList");
    if (!list) return;
    let category =
      new URLSearchParams(location.search).get("category") || "ทั้งหมด";
    const qInput = $("#serviceQuery"),
      select = $("#categorySelect");
    if (select) select.value = category;
    function draw() {
      const q = (
        qInput?.value ||
        new URLSearchParams(location.search).get("q") ||
        ""
      ).toLowerCase();
      const cat = select?.value || "ทั้งหมด";
      const data = getServices()
        .filter((s) => s.status === "published")
        .filter(
          (s) =>
            (cat === "ทั้งหมด" || s.category === cat) &&
            (!q ||
              [s.title, s.description, s.category, ...(s.forms || [])]
                .join(" ")
                .toLowerCase()
                .includes(q)),
        );
      list.innerHTML = data.length
        ? data
            .map(
              (s) => `<div class="col-md-6 col-xl-4">${serviceCard(s)}</div>`,
            )
            .join("")
        : `<div class="col-12"><div class="empty-state">${icon("search-x")}<h5>ไม่พบบริการที่ค้นหา</h5><p>ลองใช้คำค้นอื่นหรือเลือกหมวดหมู่ทั้งหมด</p></div></div>`;
      $("#resultCount").textContent = `พบ ${data.length} บริการ`;
      refreshIcons();
    }
    qInput?.addEventListener("input", draw);
    select?.addEventListener("change", draw);
    const params = new URLSearchParams(location.search);
    if (qInput) qInput.value = params.get("q") || "";
    draw();
  }
  function renderDetail() {
    const root = $("#detailRoot");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("id");
    const s = getServices().find(
      (x) => x.id === id && x.status === "published",
    );
    if (!s) {
      root.innerHTML = `<div class="empty-state">${icon("file-question")}<h3>ไม่พบบริการนี้</h3><a href="services.html" class="btn btn-msu">กลับไปหน้าบริการ</a></div>`;
      refreshIcons();
      return;
    }
    document.title = s.title + " | Registration Knowledge Hub";
    root.innerHTML = `<div class="mb-3"><a href="services.html" class="small">บริการทั้งหมด</a> <span class="text-secondary">/ ${esc(s.category)}</span></div><section class="detail-hero mb-4"><div class="d-flex flex-wrap justify-content-between gap-3"><div class="d-flex gap-3"><span class="icon-box">${icon(s.icon)}</span><div><span class="tag tag-yellow">${esc(s.category)}</span><h1 class="h3 fw-bold mt-2 mb-2">${esc(s.title)}</h1><p class="text-secondary mb-0">${esc(s.description)}</p></div></div><button class="btn btn-outline-secondary rounded-pill align-self-start" id="printBtn">${icon("printer")} พิมพ์คู่มือ</button></div><hr><div class="row g-3"><div class="col-sm-4"><div class="small-muted">กลุ่มผู้ใช้</div><strong>${esc(s.audience || "ผู้รับบริการ")}</strong></div><div class="col-sm-4"><div class="small-muted">ระยะเวลาดำเนินการ</div><strong>${esc(s.duration || "ตรวจสอบกับหน่วยงาน")}</strong></div><div class="col-sm-4"><div class="small-muted">อัปเดตข้อมูล</div><strong>${esc(s.updated || "ไม่ระบุ")}</strong></div></div></section><div class="row g-4"><div class="col-lg-8"><section class="panel p-4 mb-4"><h2 class="h5 fw-bold mb-3">${icon("list-check")} ขั้นตอนการดำเนินการ</h2>${(s.steps || []).map((x, i) => `<div class="step-row"><span class="step-no">${i + 1}</span><div>${esc(x)}</div></div>`).join("")}</section><section class="panel p-4 mb-4"><h2 class="h5 fw-bold mb-3">${icon("folder-check")} เอกสารที่ควรเตรียม</h2>${(s.documents || []).length ? `<ul class="mb-0">${s.documents.map((x) => `<li class="mb-2">${esc(x)}</li>`).join("")}</ul>` : '<p class="text-secondary mb-0">ไม่มีเอกสารที่ระบุในข้อมูลตัวอย่าง</p>'}</section><section class="panel p-4"><h2 class="h5 fw-bold mb-3">${icon("files")} แบบฟอร์มที่เกี่ยวข้อง</h2>${(s.forms || []).length ? s.forms.map((x) => `<div class="d-flex justify-content-between align-items-center border-bottom py-2"><span>${esc(x)}</span><span class="tag">ตัวอย่าง</span></div>`).join("") : '<p class="text-secondary mb-0">ไม่มีแบบฟอร์มที่ระบุ</p>'}</section></div><div class="col-lg-4"><div class="panel p-4 side-sticky"><h2 class="h6 fw-bold">ช่องทางดำเนินการ</h2><p class="small-muted">ตรวจสอบข้อมูลล่าสุดจากหน่วยงานก่อนดำเนินการ</p>${(s.links || []).map((l) => `<a class="btn btn-msu w-100 mb-2" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${icon("external-link")}</a>`).join("")}<div class="notice mt-3">หน้านี้เป็นคู่มือจำลอง ไม่ได้ส่งคำร้องหรือยืนยันสิทธิ์แทนหน่วยงาน</div><hr><h3 class="h6 fw-bold">ข้อมูลนี้มีประโยชน์หรือไม่?</h3><div class="d-flex gap-2"><button class="btn btn-sm btn-outline-secondary flex-fill" data-feedback="yes">${icon("thumbs-up")} มีประโยชน์</button><button class="btn btn-sm btn-outline-secondary flex-fill" data-feedback="no">${icon("thumbs-down")} ยังไม่ชัดเจน</button></div></div></div></div>`;
    $("#printBtn")?.addEventListener("click", () => window.print());
    $$("[data-feedback]").forEach((b) =>
      b.addEventListener("click", () =>
        toast("ขอบคุณสำหรับความคิดเห็น (ตัวอย่าง)"),
      ),
    );
    refreshIcons();
  }
  function renderFAQ() {
    const root = $("#faqList");
    if (root)
      root.innerHTML = window.HUB_FAQ.map(
        (f, i) =>
          `<div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button ${i ? "collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${i}">${esc(f.q)}</button></h2><div id="faq${i}" class="accordion-collapse collapse ${i === 0 ? "show" : ""}" data-bs-parent="#faqList"><div class="accordion-body text-secondary">${esc(f.a)}</div></div></div>`,
      ).join("");
  }
  function toast(msg) {
    let t = $("#hubToast");
    if (!t) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `<div class="toast-container position-fixed bottom-0 end-0 p-3"><div id="hubToast" class="toast"><div class="toast-body">${esc(msg)}</div></div></div>`,
      );
      t = $("#hubToast");
    }
    t.querySelector(".toast-body").textContent = msg;
    bootstrap.Toast.getOrCreateInstance(t, { delay: 2600 }).show();
  }
  document.addEventListener("DOMContentLoaded", () => {
    mountShell();
    renderHome();
    renderServices();
    renderDetail();
    renderFAQ();
  });
  window.HubToast = toast;
})();
