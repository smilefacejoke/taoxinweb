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

  /* Inquiry form → mailto fallback */
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var lines = [
        "Name: " + (data.get("name") || ""),
        "Company: " + (data.get("company") || ""),
        "Email: " + (data.get("email") || ""),
        "Phone: " + (data.get("phone") || ""),
        "Product interest: " + (data.get("product") || ""),
        "",
        "Message:",
        data.get("message") || ""
      ];
      var subject = encodeURIComponent("Website inquiry from " + (data.get("name") || "a customer"));
      var body = encodeURIComponent(lines.join("\n"));
      /* Opens the visitor's mail client with the inquiry prefilled. */
      window.location.href = "mailto:543503930@qq.com,handsomezwt@gmail.com?subject=" + subject + "&body=" + body;

      var ok = document.getElementById("form-success");
      if (ok) {
        ok.classList.add("show");
        var zh = false;
        try { zh = localStorage.getItem("taoxin-lang") === "zh"; } catch (e) {}
        ok.textContent = zh
          ? "感谢您的询价！邮件客户端应已打开。若未弹出，请直接发送邮件至 543503930@qq.com。"
          : "Thank you! Your mail client should open with the inquiry. If nothing happens, please email 543503930@qq.com directly.";
      }
      form.reset();
    });
  }
})();
