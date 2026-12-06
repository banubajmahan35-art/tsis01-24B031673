/*
 * Language switching, list rendering, mobile menu, contact form and scroll reveal.
 * No external libraries, no network requests, no cookies.
 * All visible text comes from js/content.js (window.SITE_CONTENT).
 */
(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "site-lang";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var content = window.SITE_CONTENT || {};
  var currentLang = DEFAULT_LANG;

  /* ---------- helpers ---------- */

  function $(id) { return document.getElementById(id); }

  function each(selector, fn, root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(selector), fn);
  }

  function get(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? undefined : acc[key];
    }, obj);
  }

  // Translated value for a key; falls back to English, then to "".
  function t(path) {
    var value = get(content[currentLang], path);
    if (value === undefined) value = get(content[DEFAULT_LANG], path);
    return value === undefined ? "" : value;
  }

  // localStorage can throw (private mode etc.) — then the language is simply not remembered.
  function storage(value) {
    try {
      if (value === undefined) return window.localStorage.getItem(STORAGE_KEY);
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) { /* ignore */ }
    return null;
  }

  // Creates an element; text is set with textContent, so content can never inject HTML.
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Link to another site: only https, opened in a new tab without access to this page.
  function externalLink(href, text, className) {
    var a = el("a", className, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function appendLink(parent, item) {
    if (item.link && /^https:\/\//.test(item.link)) {
      parent.appendChild(externalLink(item.link, (item.linkText || item.link) + " ↗", "card-link"));
    }
  }

  /* ---------- list renderers (chosen by data-render on the container) ---------- */

  var RENDER = {
    list: function (item) {
      return el("li", null, item);
    },
    stats: function (item) {
      var box = el("div", "stat");
      box.appendChild(el("dt", "stat-num", item.num));
      box.appendChild(el("dd", "stat-label", item.label));
      return box;
    },
    tags: function (item) {
      var group = el("div", "tag-group");
      var ul = el("ul", "tags");
      group.appendChild(el("h3", null, item.title));
      (item.tags || []).forEach(function (tag) { ul.appendChild(el("li", "tag", tag)); });
      group.appendChild(ul);
      return group;
    },
    timeline: function (item) {
      var li = el("li", "timeline-item");
      if (item.meta) li.appendChild(el("p", "meta", item.meta));
      li.appendChild(el("h3", null, item.title));
      if (item.text) li.appendChild(el("p", null, item.text));
      appendLink(li, item);
      return li;
    },
    cards: function (item) {
      var card = el("article", "card");
      if (item.icon) {
        var icon = el("span", "card-icon", item.icon);
        icon.setAttribute("aria-hidden", "true");
        card.appendChild(icon);
      }
      card.appendChild(el("h3", null, item.title));
      if (item.text) card.appendChild(el("p", null, item.text));
      appendLink(card, item);
      return card;
    }
  };

  function renderList(container, items) {
    var render = RENDER[container.getAttribute("data-render")] || RENDER.list;
    container.textContent = "";
    if (Array.isArray(items)) items.forEach(function (item) { container.appendChild(render(item)); });
  }

  /* ---------- language ---------- */

  function applyLanguage(lang) {
    currentLang = SUPPORTED.indexOf(lang) === -1 ? DEFAULT_LANG : lang;
    document.documentElement.setAttribute("lang", currentLang);

    each("[data-i18n]", function (node) {
      var value = t(node.getAttribute("data-i18n"));
      if (value) node.textContent = value;
    });
    each("[data-i18n-attr]", function (node) {
      node.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        var value = t(parts[1]);
        if (value) node.setAttribute(parts[0], value);
      });
    });
    each("[data-i18n-list]", function (node) {
      renderList(node, t(node.getAttribute("data-i18n-list")));
    });
    // messages created by the form (errors, status, buttons) remember their key in data-key
    each("[data-key]", function (node) {
      node.textContent = t(node.getAttribute("data-key"));
    });

    document.title = t("meta.title") || document.title;
    each(".lang-btn", function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });

    storage(currentLang);
    if (window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", currentLang);
      window.history.replaceState(null, "", url.toString());
    }
  }

  function initialLanguage() {
    var candidates = [
      new URLSearchParams(window.location.search).get("lang"),
      storage(),
      (navigator.language || "").slice(0, 2).toLowerCase()
    ];
    for (var i = 0; i < candidates.length; i++) {
      if (SUPPORTED.indexOf(candidates[i]) !== -1) return candidates[i];
    }
    return DEFAULT_LANG;
  }

  /* ---------- mobile menu ---------- */

  function initMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = $("site-nav");
    if (!btn || !nav) return;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
    }
    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    each("a", function (a) { a.addEventListener("click", function () { setOpen(false); }); }, nav);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- contact form ---------- */

  // Shows or clears a translated message; the key is kept so it can be re-translated.
  function setMessage(node, key) {
    if (key) {
      node.setAttribute("data-key", key);
      node.textContent = t(key);
    } else {
      node.removeAttribute("data-key");
      node.textContent = "";
    }
  }

  function validate(id, errorKey) {
    var input = $(id);
    setMessage($(id + "-err"), errorKey);
    if (errorKey) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
    return !errorKey;
  }

  // Do not open anything automatically: on phones without a mail app a mailto: link
  // silently fails (found in the manual test on iPhone Safari, defect D-05).
  function showSendChoices(name, email, message) {
    var to = window.SITE_CONTACT_EMAIL || "";
    var subject = encodeURIComponent(t("form.subject"));
    var body = encodeURIComponent(message + "\n\n— " + name + " <" + email + ">");
    var choices = $("cf-choices");

    var mailApp = el("a", "btn");
    mailApp.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    setMessage(mailApp, "form.openMail");

    var gmail = externalLink("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) +
      "&su=" + subject + "&body=" + body, "", "btn btn-ghost");
    setMessage(gmail, "form.openGmail");

    choices.textContent = "";
    choices.appendChild(mailApp);
    choices.appendChild(gmail);
    choices.hidden = false;
  }

  function initForm() {
    var form = $("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("cf-name").value.trim();
      var email = $("cf-email").value.trim();
      var message = $("cf-message").value.trim();

      var ok = [
        validate("cf-name", name ? null : "form.errName"),
        validate("cf-email", EMAIL_RE.test(email) ? null : "form.errEmail"),
        validate("cf-message", message.length >= 10 ? null : "form.errMessage")
      ].every(Boolean);

      if (!ok) {
        setMessage($("cf-status"), null);
        form.querySelector("[aria-invalid='true']").focus();
        return;
      }
      setMessage($("cf-status"), "form.ok");
      showSendChoices(name, email, message);
    });
  }

  /* ---------- gentle reveal of sections while scrolling ---------- */

  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("shown");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    each("main section:not(.hero)", function (section) {
      section.classList.add("reveal");
      io.observe(section);
    });
  }

  /* ---------- start ---------- */

  function init() {
    var emailLink = document.querySelector("[data-contact-email]");
    if (emailLink && window.SITE_CONTACT_EMAIL) {
      emailLink.href = "mailto:" + window.SITE_CONTACT_EMAIL;
      emailLink.textContent = window.SITE_CONTACT_EMAIL;
    }
    each(".lang-btn", function (btn) {
      btn.addEventListener("click", function () { applyLanguage(btn.getAttribute("data-lang")); });
    });
    initMenu();
    initForm();
    applyLanguage(initialLanguage());
    document.documentElement.classList.add("js-ready");
    initReveal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
