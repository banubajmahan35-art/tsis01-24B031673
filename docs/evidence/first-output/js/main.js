/*
 * Language switching, list rendering, mobile menu and contact-form validation.
 * No external libraries, no network requests, no cookies.
 */
(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "site-lang";
  var content = window.SITE_CONTENT || {};
  var currentLang = DEFAULT_LANG;

  /* ---------- helpers ---------- */

  function get(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function t(path) {
    var value = get(content[currentLang], path);
    if (value === undefined) value = get(content[DEFAULT_LANG], path); // graceful fallback
    return value === undefined ? "" : value;
  }

  function safeStorage(action, value) {
    try {
      if (action === "get") return window.localStorage.getItem(STORAGE_KEY);
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      /* storage blocked (private mode etc.) — language just won't be remembered */
    }
    return null;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text; // textContent: no HTML injection
    return node;
  }

  /* ---------- rendering ---------- */

  function renderList(container, items) {
    container.textContent = "";
    if (!Array.isArray(items)) return;
    var tag = container.tagName;

    items.forEach(function (item) {
      if (typeof item === "string") {
        container.appendChild(el("li", null, item));
        return;
      }
      if (tag === "OL" || tag === "UL") {
        var li = el("li", "timeline-item");
        li.appendChild(el("h3", null, item.title));
        if (item.meta) li.appendChild(el("p", "meta", item.meta));
        if (item.text) li.appendChild(el("p", null, item.text));
        container.appendChild(li);
      } else {
        var card = el("article", "card");
        card.appendChild(el("h3", null, item.title));
        if (item.text) card.appendChild(el("p", null, item.text));
        container.appendChild(card);
      }
    });
  }

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var value = t(node.getAttribute("data-i18n"));
      if (value) node.textContent = value;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (node) {
      node.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var value = t(parts[1]);
        if (value) node.setAttribute(parts[0], value);
      });
    });

    document.querySelectorAll("[data-i18n-list]").forEach(function (node) {
      renderList(node, t(node.getAttribute("data-i18n-list")));
    });

    document.title = t("meta.title") || document.title;

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    // re-translate any visible validation messages
    document.querySelectorAll(".field-error[data-key]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-key"));
    });
    var status = document.getElementById("cf-status");
    if (status && status.getAttribute("data-key")) status.textContent = t(status.getAttribute("data-key"));

    safeStorage("set", lang);
    if (window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    }
  }

  function initialLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = safeStorage("get");
    if (SUPPORTED.indexOf(saved) !== -1) return saved;
    var browser = (navigator.language || "").slice(0, 2).toLowerCase();
    if (browser === "kk" || browser === "ru") return browser;
    return DEFAULT_LANG;
  }

  /* ---------- mobile menu ---------- */

  function initMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;

    function close() {
      btn.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- contact form ---------- */

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(id, key) {
    var input = document.getElementById(id);
    var msg = document.getElementById(id + "-err");
    if (key) {
      msg.setAttribute("data-key", key);
      msg.textContent = t(key);
      input.setAttribute("aria-invalid", "true");
    } else {
      msg.removeAttribute("data-key");
      msg.textContent = "";
      input.removeAttribute("aria-invalid");
    }
    return !key;
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cf-name").value.trim();
      var email = document.getElementById("cf-email").value.trim();
      var message = document.getElementById("cf-message").value.trim();
      var status = document.getElementById("cf-status");

      var ok = true;
      ok = setError("cf-name", name.length < 1 ? "form.errName" : null) && ok;
      ok = setError("cf-email", !EMAIL_RE.test(email) ? "form.errEmail" : null) && ok;
      ok = setError("cf-message", message.length < 10 ? "form.errMessage" : null) && ok;

      if (!ok) {
        status.removeAttribute("data-key");
        status.textContent = "";
        var firstBad = form.querySelector("[aria-invalid='true']");
        if (firstBad) firstBad.focus();
        return;
      }

      var body = message + "\n\n— " + name + " <" + email + ">";
      var href = "mailto:" + encodeURIComponent(window.SITE_CONTACT_EMAIL || "") +
        "?subject=" + encodeURIComponent(t("form.subject")) +
        "&body=" + encodeURIComponent(body);

      status.setAttribute("data-key", "form.ok");
      status.textContent = t("form.ok");
      window.location.href = href;
    });
  }

  /* ---------- start ---------- */

  function init() {
    var emailLink = document.querySelector("[data-contact-email]");
    if (emailLink && window.SITE_CONTACT_EMAIL) {
      emailLink.href = "mailto:" + window.SITE_CONTACT_EMAIL;
      emailLink.textContent = window.SITE_CONTACT_EMAIL;
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { applyLanguage(btn.getAttribute("data-lang")); });
    });

    initMenu();
    initForm();
    applyLanguage(initialLanguage());
    document.documentElement.classList.add("js-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
