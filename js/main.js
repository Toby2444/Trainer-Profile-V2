(() => {
  "use strict";
  const $ = query => document.querySelector(query);
  const all = query => Array.from(document.querySelectorAll(query));
  const data = window.COACH;
  const preview = data.preview;
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function icon(id) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#" + id);
    svg.setAttribute("aria-hidden", "true");
    svg.append(use);
    return svg;
  }
  function photo(src, alt) {
    const img = new Image();
    img.alt = alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.src = src;
    return img;
  }
  function reveal(section, links) {
    $(section).hidden = false;
    all(links).forEach(a => { a.hidden = false; });
  }

  function profile() {
    if (data.name.trim()) {
      $(".identity").setAttribute("aria-label", data.name + " 回到首頁");
      all("[data-name], #headline").forEach(el => { el.textContent = data.name; });
      if (!document.title.includes(data.name)) document.title = data.name + "｜" + document.title;
    }
    const container = $("#profile");
    const slot = $(".portrait");
    if (data.portrait) {
      const portrait = photo(data.portrait, data.portraitAlt || data.name + " 教練形象照");
      portrait.loading = "eager";
      slot.replaceChildren(portrait);
    }
    slot.hidden = !data.portrait && !preview;
    const bio = $(".bio");
    for (const [label, value] of [["個人背景", data.background], ["教學理念", data.philosophy], ["專業領域", data.specialties]]) {
      if (!value.trim()) continue;
      const block = element("div");
      block.append(element("h3", "", label), element("p", "", value));
      bio.append(block);
    }
    if (!bio.children.length) bio.remove();

    container.hidden = !container.children.length;
  }

  function certificates() {
    const list = $("#cert-list");
    const records = data.certificates.filter(c =>
      c.published === true && c.earned === true && c.image && c.title && c.date && c.issuer && c.description);
    if (!data.certificates.length && preview) {
      list.classList.add("demo");
      records.push(preview.certificate);
    }
    // 學經歷與證照可獨立呈現，不必等到兩者都有資料才顯示。
    const history = $("#experience");
    for (const [heading, entries, hint] of [
      ["學歷", data.education, "學校名稱、科系與學位"],
      ["相關工作經歷", data.work, "任職期間、工作單位與職稱"]
    ]) {
      const rows = (entries || []).filter(row => row.title?.trim());
      if (!rows.length && !preview) continue;
      const group = element("div", "history");
      group.append(element("h3", "", heading));
      const items = element("ul");
      if (!rows.length) items.append(element("li", "period", hint + "（待填）"));
      for (const row of rows) {
        const li = element("li");
        if (row.period) li.append(element("span", "period", row.period));
        li.append(element("strong", "", row.title));
        if (row.detail) li.append(element("p", "", row.detail));
        items.append(li);
      }
      group.append(items);
      history.append(group);
    }
    history.hidden = !history.children.length;
    // 保留正式站的區塊與導覽，不公開測試卡片。
    if (!records.length && history.hidden) {
      list.append(element("p", "contact-body", "如想了解教練的專業資格與教學經歷，歡迎直接詢問 Toby。"));
      $("#cert-title").textContent = $("[data-cert-link]").textContent = "證照與學經歷";
    }
    if (!history.hidden) {
      const title = records.length ? "證照與學經歷" : "學經歷";
      $("#cert-title").textContent = title;
      $("[data-cert-link]").textContent = title;
      $("#certifications .eyebrow").lastChild.textContent = records.length ? "Credentials" : "Experience";
    }
    reveal("#certifications", "[data-cert-link]");
    for (const cert of records) {
      const card = element("article", "cert");
      const button = element("button");
      button.type = "button";
      button.setAttribute("aria-label", "放大檢視 " + cert.title);
      button.append(photo(cert.thumb || cert.image, cert.alt || cert.title), icon("expand"));
      const info = element("div");
      info.append(element("h3", "", cert.title));
      if (cert.issuer) {
        const issued = element("p", "issuer", cert.issuer);
        const date = element("time", "", cert.date);
        date.dateTime = cert.date;
        issued.append(date);
        info.append(issued);
      }
      info.append(element("p", "", cert.description));
      button.addEventListener("click", () => window.openCoachGallery(cert.title, [{
        type: "image", src: cert.image, alt: cert.alt || cert.title, caption: "點選圖片可切換放大或縮小"
      }], button, true));
      card.append(button, info);
      list.append(card);
    }
  }

  function projects() {
    const records = data.projects.filter(p => p.published === true && p.title && p.cover && Array.isArray(p.media));
    if (!data.projects.length && preview) records.push(...preview.projects);
    for (const project of records) {
      const items = project.media.filter(m => m.src && ["image", "video"].includes(m.type));
      if (!items.length) continue;
      const card = element("article", "project");
      const cover = element("div", "cover");
      const count = element("span", "count");
      count.append(icon("photos"), String(items.length));
      count.setAttribute("aria-hidden", "true");
      cover.append(photo(project.cover, project.coverAlt || project.title), count);

      // 以原生按鈕保留鍵盤語意，用 CSS 將點擊範圍延伸至整張卡。
      const heading = element("h3");
      const trigger = element("button", "", project.title);
      trigger.type = "button";
      trigger.setAttribute("aria-label", project.title + "，開啟相簿，共 " + items.length + " 項媒體");
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.append(icon("diagonal"));
      trigger.addEventListener("click", () => window.openCoachGallery(project.title, items, trigger));
      heading.append(trigger);
      card.append(cover, heading, element("p", "", project.description));
      $("#project-list").append(card);
    }
    if (!$("#project-list").children.length) {
      $("#project-list").append(element("p", "contact-body", "目前尚無公開的學員案例。想了解適合自己的訓練方式，歡迎聯絡 Toby。"));
    }
    reveal("#results", "[data-results-link]");
  }

  function channels() {
    // 只接受 HTTPS 或純 Email。未設定時不建立無效連結，也不猜測社群帳號。
    for (const contact of data.contacts) {
      let href = "";
      if (contact.email && /^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(contact.email)) {
        href = "mailto:" + contact.email;
      } else if (contact.url) {
        try {
          const url = new URL(contact.url);
          if (url.protocol === "https:") href = url.href;
        } catch { /* 格式錯誤的網址不對外開放。 */ }
      }
      if (!href && !preview) continue;
      const row = element(href ? "a" : "div", "channel", contact.label);
      if (href) {
        row.href = href;
        if (!href.startsWith("mailto:")) {
          row.target = "_blank";
          row.rel = "noopener noreferrer";
        }
        if (contact.email || contact.detail) row.append(element("small", "", contact.email || contact.detail));
        row.append(icon("diagonal"));
      } else row.append(element("small", "", "尚未設定"));
      $("#channels").append(row);
    }
    if (!$("#channels").children.length) {
      $("#channels").hidden = true;
      $(".no-contact").hidden = false;
      $(".contact-body").hidden = true;
      all('a[href="#contact"]:not(nav a):not(.scroll)').forEach(link => { link.hidden = true; });
    }
  }

  function navigation() {
    const toggle = $(".menu-toggle"), header = $(".header");
    function menu(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
    }
    toggle.addEventListener("click", () => menu(toggle.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("click", e => {
      if (!header.contains(e.target) || e.target.closest("a")) menu(false);
    });
    document.addEventListener("focusin", e => { if (!header.contains(e.target)) menu(false); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        menu(false);
        toggle.focus();
      }
    });
    const links = all("nav a:not([hidden])");
    const sections = links.map(a => $(a.hash));
    $(".scroll").href = !$("#profile").hidden ? "#profile" : links[1].hash;
    let pending = false;
    function refresh() {
      pending = false;
      if (document.body.classList.contains("viewing")) return;
      let current = 0;
      sections.forEach((s,i) => { if (s.getBoundingClientRect().top <= header.offsetHeight + 70) current = i; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) current = sections.length - 1;
      links.forEach((a,i) => {
        if (i === current) a.setAttribute("aria-current","location");
        else a.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", () => {
      if (!pending) { pending = true; requestAnimationFrame(refresh); }
    }, { passive: true });
    window.addEventListener("resize", () => { if (innerWidth >= 1024) menu(false); refresh(); });
    refresh();
  }

  document.documentElement.classList.remove("no-js");
  profile();
  certificates();
  projects();
  channels();
  navigation();
  $("#year").textContent = new Date().getFullYear();
})();
