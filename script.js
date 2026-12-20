"use strict";

const tabList = document.querySelector(".stats-tabs");
const tabs = Array.from(document.querySelectorAll("[data-stat-tab]"));

if (tabList && tabs.length) {
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
  if (panels.every((panel) => panel !== null)) {
    const activate = (index) => {
      tabs.forEach((tab, current) => {
        const selected = current === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[current].hidden = !selected;
      });
    };
    tabList.setAttribute("role", "tablist");
    tabs.forEach((tab, index) => {
      tab.setAttribute("role", "tab");
      panels[index].setAttribute("role", "tabpanel");
      panels[index].setAttribute("aria-labelledby", tab.id);
      panels[index].tabIndex = 0;
      tab.addEventListener("click", () => activate(index));
      tab.addEventListener("keydown", (event) => {
        let next;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(next);
        tabs[next].focus();
      });
    });
    activate(0);
    tabList.hidden = false;
  } else {
    console.error("A statistics preview panel is missing.");
  }
}

const mobileMenu = document.querySelector(".mobile-nav");
if (mobileMenu) {
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => { mobileMenu.open = false; });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.open) {
      mobileMenu.open = false;
      mobileMenu.querySelector("summary").focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!mobileMenu.contains(event.target)) mobileMenu.open = false;
  });
}

const screenshots = Array.from(document.querySelectorAll(".product-frame > img, .highlights-strip img, .stats-panel > img"));
if (screenshots.length) {
  const gallery = document.createElement("dialog");
  gallery.className = "image-gallery";
  gallery.setAttribute("aria-labelledby", "gallery-title");
  gallery.innerHTML = `
    <div class="gallery-shell">
      <header class="gallery-header">
        <div><h2 id="gallery-title">Scout Trainer gallery</h2><p class="gallery-counter" aria-live="polite"></p></div>
        <button type="button" class="gallery-control gallery-close" aria-label="Close gallery" autofocus><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
      </header>
      <div class="gallery-stage">
        <img class="gallery-image" alt="" width="1920" height="1032">
        <p class="gallery-loading" role="status" hidden>Loading image...</p>
        <p class="gallery-error" role="alert" hidden>This image could not load. Try another image or open the original.</p>
        <button type="button" class="gallery-control gallery-prev" aria-label="Previous image"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg></button>
        <button type="button" class="gallery-control gallery-next" aria-label="Next image"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>
      </div>
      <div class="gallery-footer"><p class="gallery-caption"></p><a class="gallery-original" target="_blank" rel="noopener noreferrer">Open original<span class="sr-only"> (opens in a new tab)</span></a></div>
      <div class="gallery-thumbnails" role="group" aria-label="All screenshots"></div>
    </div>`;
  document.body.append(gallery);

  const image = gallery.querySelector(".gallery-image");
  const loading = gallery.querySelector(".gallery-loading");
  const error = gallery.querySelector(".gallery-error");
  const counter = gallery.querySelector(".gallery-counter");
  const caption = gallery.querySelector(".gallery-caption");
  const original = gallery.querySelector(".gallery-original");
  const thumbnailList = gallery.querySelector(".gallery-thumbnails");
  const entries = screenshots.map((screenshot) => {
    const sources = screenshot.getAttribute("srcset")?.split(",").map((source) => source.trim().split(/\s+/)[0]);
    return {
      full: sources?.[sources.length - 1] || screenshot.src,
      thumbnail: sources?.[0] || screenshot.src,
      caption: screenshot.alt,
    };
  });
  let selected = 0;
  let opener;
  const thumbnails = [];
  const showImage = (index) => {
    selected = (index + entries.length) % entries.length;
    const entry = entries[selected];
    loading.hidden = false;
    error.hidden = true;
    image.hidden = true;
    image.alt = entry.caption;
    image.src = entry.full;
    caption.textContent = entry.caption;
    counter.textContent = `Image ${selected + 1} of ${entries.length}`;
    original.href = entry.full;
    thumbnails.forEach((thumbnail, current) => {
      if (current === selected) thumbnail.setAttribute("aria-current", "true");
      else thumbnail.removeAttribute("aria-current");
    });
    thumbnails[selected].scrollIntoView({ block: "nearest", inline: "nearest" });
  };
  image.addEventListener("load", () => { loading.hidden = true; image.hidden = false; });
  image.addEventListener("error", () => { loading.hidden = true; error.hidden = false; });

  screenshots.forEach((screenshot, index) => {
    const thumbnail = document.createElement("button");
    thumbnail.type = "button";
    thumbnail.className = "gallery-thumbnail";
    thumbnail.setAttribute("aria-label", `View image ${index + 1}: ${entries[index].caption}`);
    const preview = document.createElement("img");
    preview.src = entries[index].thumbnail;
    preview.alt = "";
    preview.width = 96;
    preview.height = 52;
    preview.loading = "lazy";
    thumbnail.append(preview);
    thumbnail.addEventListener("click", () => showImage(index));
    thumbnailList.append(thumbnail);
    thumbnails.push(thumbnail);

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "gallery-trigger";
    trigger.setAttribute("aria-label", `Open image gallery: ${screenshot.alt}`);
    screenshot.before(trigger);
    trigger.append(screenshot);
    const hint = document.createElement("span");
    hint.className = "gallery-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "View gallery";
    trigger.append(hint);
    trigger.addEventListener("click", () => {
      opener = trigger;
      gallery.showModal();
      document.documentElement.classList.add("gallery-open");
      showImage(index);
    });
  });
  gallery.querySelector(".gallery-prev").addEventListener("click", () => showImage(selected - 1));
  gallery.querySelector(".gallery-next").addEventListener("click", () => showImage(selected + 1));
  gallery.querySelector(".gallery-close").addEventListener("click", () => gallery.close());
  gallery.addEventListener("click", (event) => { if (event.target === gallery) gallery.close(); });
  gallery.addEventListener("keydown", (event) => {
    let next;
    if (event.key === "ArrowLeft") next = selected - 1;
    else if (event.key === "ArrowRight") next = selected + 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = entries.length - 1;
    else return;
    event.preventDefault();
    showImage(next);
  });
  gallery.addEventListener("close", () => {
    if (gallery.open) return;
    document.documentElement.classList.remove("gallery-open");
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  });
}
