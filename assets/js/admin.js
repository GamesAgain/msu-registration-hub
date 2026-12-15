(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(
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
  let editing = null;
  function services() {
    return Hub.getServices();
  }
  function render() {
    const all = services();
    $("#adminTable").innerHTML = all
      .map(
        (s) =>
          `<tr><td><strong>${esc(s.title)}</strong><div class="small-muted">${esc(s.id)}</div></td><td>${esc(s.category)}</td><td><span class="tag ${s.status === "published" ? "tag-green" : "tag-yellow"}">${s.status === "published" ? "เผยแพร่" : "ฉบับร่าง"}</span></td><td>${esc(s.updated || "-")}</td><td class="text-end"><button class="btn btn-sm btn-outline-secondary" data-edit="${esc(s.id)}" title="แก้ไข"><i data-lucide="pencil"></i></button> <button class="btn btn-sm btn-outline-danger" data-delete="${esc(s.id)}" title="ลบ"><i data-lucide="trash-2"></i></button></td></tr>`,
      )
      .join("");
    $("#statAll").textContent = all.length;
    $("#statPublished").textContent = all.filter(
      (x) => x.status === "published",
    ).length;
    $("#statDraft").textContent = all.filter(
      (x) => x.status !== "published",
    ).length;
    $("#statCategories").textContent = new Set(all.map((x) => x.category)).size;
    lucide.createIcons();
    document
      .querySelectorAll("[data-edit]")
      .forEach((b) => (b.onclick = () => edit(b.dataset.edit)));
    document
      .querySelectorAll("[data-delete]")
      .forEach((b) => (b.onclick = () => remove(b.dataset.delete)));
  }
  function edit(id) {
    const s = services().find((x) => x.id === id);
    if (!s) return;
    editing = id;
    $("#serviceModalTitle").textContent = "แก้ไขบริการ";
    $("#fTitle").value = s.title;
    $("#fId").value = s.id;
    $("#fCategory").value = s.category;
    $("#fIcon").value = s.icon || "file-text";
    $("#fDescription").value = s.description;
    $("#fAudience").value = s.audience || "";
    $("#fDuration").value = s.duration || "";
    $("#fSteps").value = (s.steps || []).join("\n");
    $("#fDocuments").value = (s.documents || []).join("\n");
    $("#fForms").value = (s.forms || []).join("\n");
    $("#fStatus").value = s.status;
    bootstrap.Modal.getOrCreateInstance($("#serviceModal")).show();
  }
  function remove(id) {
    if (!confirm("ต้องการลบบริการนี้จากข้อมูลจำลองหรือไม่?")) return;
    Hub.saveServices(services().filter((x) => x.id !== id));
    render();
    HubToast("ลบบริการแล้ว");
  }
  document.addEventListener("DOMContentLoaded", () => {
    render();
    $("#addService").onclick = () => {
      editing = null;
      $("#serviceModalTitle").textContent = "เพิ่มบริการใหม่";
      $("#serviceForm").reset();
      $("#fId").disabled = false;
      bootstrap.Modal.getOrCreateInstance($("#serviceModal")).show();
    };
    $("#serviceForm").onsubmit = (e) => {
      e.preventDefault();
      const all = services(),
        id = $("#fId").value.trim() || "service-" + Date.now();
      if (!editing && all.some((x) => x.id === id)) {
        alert("รหัสบริการนี้มีแล้ว");
        return;
      }
      const obj = {
        id,
        title: $("#fTitle").value.trim(),
        category: $("#fCategory").value,
        icon: $("#fIcon").value.trim() || "file-text",
        description: $("#fDescription").value.trim(),
        audience: $("#fAudience").value.trim(),
        duration: $("#fDuration").value.trim(),
        steps: $("#fSteps")
          .value.split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
        documents: $("#fDocuments")
          .value.split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
        forms: $("#fForms")
          .value.split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
        links: [
          {
            label: "เว็บไซต์กองทะเบียนและประมวลผล",
            url: "https://regpr.msu.ac.th/",
          },
        ],
        popular: false,
        status: $("#fStatus").value,
        updated: new Date().toLocaleDateString("th-TH", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      const idx = all.findIndex((x) => x.id === editing);
      if (idx >= 0) all[idx] = obj;
      else all.unshift(obj);
      Hub.saveServices(all);
      bootstrap.Modal.getInstance($("#serviceModal")).hide();
      $("#fId").disabled = false;
      render();
      HubToast("บันทึกข้อมูลแล้ว");
    };
    $("#exportData").onclick = () => {
      const blob = new Blob([JSON.stringify(services(), null, 2)], {
          type: "application/json",
        }),
        a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "msu-hub-demo-data.json";
      a.click();
      URL.revokeObjectURL(a.href);
    };
    $("#resetData").onclick = () => {
      if (
        confirm("คืนค่าข้อมูลตัวอย่างเริ่มต้น? การแก้ไขในเครื่องนี้จะหายไป")
      ) {
        localStorage.removeItem(Hub.storeKey);
        render();
        HubToast("คืนค่าข้อมูลตัวอย่างแล้ว");
      }
    };
    $("#fId").addEventListener(
      "input",
      () =>
        ($("#fId").value = $("#fId")
          .value.toLowerCase()
          .replace(/[^a-z0-9-]/g, "-")),
    );
  });
})();
