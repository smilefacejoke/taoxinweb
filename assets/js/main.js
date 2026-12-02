/* Taoxin Automation — site interactions */

(function () {
  "use strict";

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.classList.remove("open");
      });
    });
  }

  /* Scroll reveal */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Product filter (products page) */
  var filterBar = document.querySelector(".filter-bar");
  if (filterBar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
    filterBar.addEventListener("click", function (ev) {
      var btn = ev.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      var key = btn.getAttribute("data-filter");
      cards.forEach(function (card) {
        var match = key === "all" || card.getAttribute("data-category") === key;
        card.style.display = match ? "" : "none";
      });
    });
  }

  /* Inquiry form → FormSubmit (AJAX, no page reload) */
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var ok = document.getElementById("form-success");
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;

      var endpoint = (form.action || "").replace("formsubmit.co/", "formsubmit.co/ajax/");
      var ctrl = new AbortController();
      var timer = setTimeout(function () { ctrl.abort(); }, 20000);

      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: ctrl.signal
      })
        .then(function (res) {
          return res.json().then(
            function (data) {
              return res.ok && data && (data.success === "true" || data.success === true);
            },
            function () {
              return res.ok && res.headers.get("content-type") === null;
            }
          );
        })
        .then(function (success) {
          var zh = false;
          try { zh = localStorage.getItem("taoxin-lang") === "zh"; } catch (e) {}
          if (!ok) return;
          ok.classList.add("show");
          if (success) {
            ok.style.color = "";
            ok.textContent = zh
              ? "感谢您的询价！我们已收到，将尽快回复您。"
              : "Thank you! Your inquiry has been sent. We'll get back to you shortly.";
            form.reset();
          } else {
            ok.style.color = "#f87171";
            ok.textContent = zh
              ? "提交失败，请直接发送邮件至 sales@taoxintech.win。"
              : "Something went wrong. Please email us at sales@taoxintech.win instead.";
          }
        })
        .catch(function () {
          if (!ok) return;
          ok.classList.add("show");
          ok.style.color = "#f87171";
          ok.textContent = "提交失败，请直接发送邮件至 sales@taoxintech.win。 / Please email us at sales@taoxintech.win.";
        })
        .finally(function () {
          clearTimeout(timer);
          if (btn) btn.disabled = false;
        });
    });
  }
})();
