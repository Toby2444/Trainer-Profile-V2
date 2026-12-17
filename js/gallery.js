/* 證照與案例共用原生對話框。只掛載目前的一張照片或一支影片。 */
(() => {
  "use strict";
  const dialog = document.querySelector("#viewer");
  const $ = selector => dialog.querySelector(selector);
  const stage = $("#stage"), media = $("#media"), message = $(".load-error");
  const prev = $("#prev"), next = $("#next"), dismiss = $("#dismiss");
  const zoom = $("#zoom");
  let items = [], index = 0, origin, savedY, gesture;
  let ignoreClickUntil = 0;
  const nativeDialog = typeof dialog.showModal === "function";

  function unload() {
    const clip = media.querySelector("video");
    if (clip) {
      // 離開媒體時連同下載一起停止，避免背景播放與錯誤事件污染下一項。
      clip.onerror = null;
      clip.pause();
      clip.removeAttribute("src");
      clip.load();
    }
    media.replaceChildren();
  }

  function show(i) {
    if (i < 0 || i >= items.length) return;
    unload();
    index = i;
    const item = items[i];
    const video = item.type === "video";
    const node = document.createElement(video ? "video" : "img");
    message.hidden = true;
    stage.classList.remove("zoomed");
    zoom.setAttribute("aria-pressed", "false");
    stage.scrollTop = stage.scrollLeft = 0;
    $("#position").textContent = (i + 1) + " / " + items.length;
    $("#caption").textContent = item.caption || "";
    $("#caption").scrollTop = 0;
    const focused = document.activeElement;
    prev.disabled = i === 0;
    next.disabled = i === items.length - 1;
    if (items.length > 1 && !prev.hidden) {
      if (prev.disabled && focused === prev) next.focus({ preventScroll: true });
      if (next.disabled && focused === next) prev.focus({ preventScroll: true });
    }
    if (video) {
      node.controls = true;
      node.playsInline = true;
      node.preload = "metadata";
      node.setAttribute("aria-label", item.caption || "專案影片");
      if (item.poster) node.poster = item.poster;
      if (item.subtitles) {
        const track = document.createElement("track");
        track.kind = "captions";
        track.label = "繁體中文";
        track.srclang = "zh-Hant";
        track.src = item.subtitles;
        track.default = true;
        node.append(track);
      }
    } else {
      node.alt = item.alt || item.caption || $("#viewer-title").textContent;
      node.draggable = false;
    }
    node.onerror = () => {
      if (media.contains(node)) {
        node.hidden = true;
        message.hidden = false;
      }
    };
    media.append(node);
    node.src = item.src;
  }

  window.openCoachGallery = (title, list, trigger, certificate = false) => {
    if (!list.length || dialog.open) return;
    items = list;
    origin = trigger;
    savedY = window.scrollY;
    gesture = null;
    ignoreClickUntil = 0;
    document.body.style.top = -savedY + "px";
    document.body.classList.add("viewing");
    $("#viewer-title").textContent = title;
    prev.hidden = next.hidden = items.length === 1;
    zoom.hidden = !certificate;
    stage.classList.toggle("single", certificate);
    if (nativeDialog) dialog.showModal();
    else {
      dialog.setAttribute("open", "");
      dialog.setAttribute("role", "dialog");
      dialog.setAttribute("aria-modal", "true");
    }
    show(0);
    dismiss.focus({ preventScroll: true });
  };

  function closeViewer() {
    if (!items.length) return;
    unload();
    items = [];
    gesture = null;
    if (nativeDialog && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    document.body.classList.remove("viewing");
    document.body.style.top = "";
    const root = document.documentElement;
    const behavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, savedY);
    origin.focus({ preventScroll: true });
    root.style.scrollBehavior = behavior;
  }

  dismiss.addEventListener("click", closeViewer);
  dialog.addEventListener("cancel", event => { event.preventDefault(); closeViewer(); });
  dialog.addEventListener("close", () => { if (!dialog.open) closeViewer(); });
  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  $("#retry").addEventListener("click", () => { show(index); dismiss.focus(); });

  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (document.fullscreenElement) return;
      event.preventDefault();
      closeViewer();
      return;
    }
    if (event.key === "Tab") {
      const focusable = Array.from(dialog.querySelectorAll("button:not(:disabled),video[controls]"))
        .filter(el => el.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && event.target === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && event.target === last && last.tagName !== "VIDEO") {
        event.preventDefault(); first.focus();
      }
      return;
    }
    if (event.target.closest("video") || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      show(index + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  function toggleZoom(event) {
    if (!message.hidden) return;
    const enlarged = stage.classList.toggle("zoomed");
    zoom.setAttribute("aria-pressed", String(enlarged));
    if (enlarged) {
      const box = stage.getBoundingClientRect();
      const x = event ? (event.clientX - box.left) / box.width : .5;
      const y = event ? (event.clientY - box.top) / box.height : .5;
      stage.scrollLeft = x * (stage.scrollWidth - box.width);
      stage.scrollTop = y * (stage.scrollHeight - box.height);
    }
  }
  zoom.addEventListener("click", () => toggleZoom());
  stage.addEventListener("click", event => {
    if (event.target.closest("video,button,.load-error") || performance.now() < ignoreClickUntil) return;
    if (stage.classList.contains("single")) toggleZoom(event);
    else if (items.length > 1) {
      const box = stage.getBoundingClientRect();
      show(index + (event.clientX < box.left + box.width / 2 ? -1 : 1));
    }
  });

  // 原生影片的進度列、音量及全螢幕都交給播放器。影片也可從下方說明區左右滑動。
  const layout = $(".viewer-layout");
  layout.addEventListener("touchstart", event => {
    gesture = null;
    if (items.length <= 1 || event.touches.length !== 1 ||
        event.target.closest("button,.viewer-head,.load-error") ||
        (window.visualViewport && visualViewport.scale > 1.01)) return;
    const t = event.touches[0];
    if (event.target.closest("video")) {
      const r = event.target.getBoundingClientRect();
      if (t.clientY > r.bottom - 90 || t.clientY < r.top + 65) return;
    }
    gesture = { x: t.clientX, y: t.clientY, id: t.identifier };
  }, { passive: true });
  layout.addEventListener("touchcancel", () => { gesture = null; });
  layout.addEventListener("touchmove", event => {
    if (event.touches.length > 1) gesture = null;
  }, { passive: true });
  layout.addEventListener("touchend", event => {
    const start = gesture;
    gesture = null;
    const t = event.changedTouches[0];
    if (!start || !t || t.identifier !== start.id) return;
    const dx = t.clientX - start.x, dy = t.clientY - start.y;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    // 避免部分瀏覽器在 touchend 後再派送一次 click。
    ignoreClickUntil = performance.now() + 400;
    show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
