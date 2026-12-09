/* First-party UTM capture. sessionStorage only — no cookies, no network calls. */
(function () {
  "use strict";

  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  var STORE_UTM = "sth_utm";
  var STORE_REF = "sth_referrer";

  function storageGet(key) {
    try {
      return sessionStorage.getItem(key) || "";
    } catch (err) {
      return "";
    }
  }

  function storageSet(key, value) {
    try {
      sessionStorage.setItem(key, value);
    } catch (err) {
      /* Storage can be blocked. Forms still submit. */
    }
  }

  function clean(value, max) {
    return String(value || "").replace(/[\r\n]/g, " ").trim().slice(0, max);
  }

  function capture() {
    var params = new URLSearchParams(window.location.search);
    var found = {};
    var i;
    for (i = 0; i < UTM_KEYS.length; i++) {
      var key = UTM_KEYS[i];
      var value = params.get(key);
      if (value) found[key] = clean(value, 200);
    }
    if (Object.keys(found).length) storageSet(STORE_UTM, JSON.stringify(found));
    var referrer = clean(document.referrer, 500);
    if (referrer && !storageGet(STORE_REF)) storageSet(STORE_REF, referrer);
  }

  function utmString() {
    var raw = storageGet(STORE_UTM);
    if (!raw) return "";
    try {
      var obj = JSON.parse(raw);
      var parts = [];
      var i;
      for (i = 0; i < UTM_KEYS.length; i++) {
        var key = UTM_KEYS[i];
        if (obj[key]) parts.push(key + "=" + obj[key]);
      }
      return parts.join("&");
    } catch (err) {
      return "";
    }
  }

  function field(form, name) {
    var input = form.querySelector('input[name="' + name + '"]');
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      form.appendChild(input);
    }
    return input;
  }

  function fillForms() {
    var utm = utmString();
    var source = storageGet(STORE_REF);
    var forms = document.getElementsByTagName("form");
    var i;
    for (i = 0; i < forms.length; i++) {
      field(forms[i], "utm").value = utm;
      field(forms[i], "source").value = source;
    }
  }

  function showThanks() {
    var thanks = document.getElementById("thanks");
    if (!thanks) return;
    var params = new URLSearchParams(window.location.search);
    var mode = "";
    if (params.get("signup") === "thanks") mode = "signup";
    else if (params.get("feedback") === "thanks") mode = "feedback";
    if (!mode) return;
    thanks.hidden = false;
    var line = document.getElementById(mode === "signup" ? "thanks-signup" : "thanks-feedback");
    if (line) line.hidden = false;
  }

  function bindSticky() {
    var bar = document.getElementById("sticky-cta");
    if (!bar) return;
    function onScroll() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var top = window.scrollY || doc.scrollTop || 0;
      if (max > 0 && top / max >= 0.4) {
        bar.hidden = false;
        document.body.classList.add("has-sticky");
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  capture();

  function start() {
    fillForms();
    showThanks();
    bindSticky();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
