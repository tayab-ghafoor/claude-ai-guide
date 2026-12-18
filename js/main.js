(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Dark / light theme ---------- */
  var tbtn = document.querySelector(".theme-toggle");
  function paintToggle() {
    if (!tbtn) return;
    var dark = root.getAttribute("data-bs-theme") === "dark";
    tbtn.innerHTML = '<i class="bi bi-' + (dark ? "sun" : "moon-stars") + '"></i>';
    tbtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  if (tbtn) {
    paintToggle();
    tbtn.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-bs-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      paintToggle();
    });
  }

  /* ---------- Scroll reveal ---------- */
  var targets = document.querySelectorAll(
    "main h2, main .lead, main .card, main .stat, main .steps li, main .chip, main .img-slot, main .verdict, main .note, main .example, main .shot, .pager a, .cta-band, .hero-stats li",
  );
  var seen = new Map();
  targets.forEach(function (el) {
    var p = el.parentElement,
      i = seen.get(p) || 0;
    seen.set(p, i + 1);
    el.classList.add("reveal");
    el.style.setProperty("--d", Math.min(i, 5) * 80 + "ms");
  });
  function done(el) {
    el.classList.remove("reveal", "in");
    el.style.removeProperty("--d");
  }
  function show(el) {
    el.classList.add("in");
    el.addEventListener("transitionend", function f(e) {
      if (e.propertyName === "opacity") {
        el.removeEventListener("transitionend", f);
        done(el);
      }
    });
  }

  /* ---------- Count-up numbers and bars ---------- */
  function countUp(el) {
    var to = parseFloat(el.dataset.to),
      dec = +(el.dataset.dec || 0),
      suf = el.dataset.suffix || "";
    if (reduce) {
      el.textContent = to.toFixed(dec) + suf;
      return;
    }
    var t0 = null,
      dur = 1400;
    (function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1),
        e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  document.querySelectorAll(".fill").forEach(function (f) {
    f.style.setProperty("--w", f.dataset.w + "%");
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          io.unobserve(el);
          if (el.classList.contains("reveal")) show(el);
          if (el.classList.contains("count")) countUp(el);
          if (el.classList.contains("fill")) el.classList.add("go");
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach(function (el) {
      io.observe(el);
    });
    document.querySelectorAll(".count, .fill").forEach(function (el) {
      io.observe(el);
    });
  } else {
    targets.forEach(done);
    document.querySelectorAll(".count").forEach(countUp);
    document.querySelectorAll(".fill").forEach(function (f) {
      f.classList.add("go");
    });
  }

  /* ---------- Nav shadow, reading progress, back-to-top ---------- */
  var nav = document.querySelector(".site-nav"),
    bar = document.querySelector(".progress-top span"),
    top = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY,
      h = root.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle("scrolled", y > 8);
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (top) top.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (top)
    top.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });

  /* ---------- Mobile "jump to section" built from the sidebar ---------- */
  var toc = document.getElementById("toc"),
    main = document.querySelector("main");
  if (toc && main) {
    var wrap = document.createElement("div");
    wrap.className = "jump d-lg-none";
    var html =
      '<label class="form-label fw-semibold" for="jump">Jump to a section</label><select id="jump" class="form-select">';
    toc.querySelectorAll("a").forEach(function (a) {
      html += '<option value="' + a.getAttribute("href") + '">' + a.textContent + "</option>";
    });
    wrap.innerHTML = html + "</select>";
    main.insertBefore(wrap, main.firstChild);
    wrap.querySelector("select").addEventListener("change", function () {
      location.hash = this.value;
    });
  }

  /* ---------- Tutorial quiz ---------- */
  var box = document.getElementById("quiz-box");
  if (box) {
    var Q = [
      {
        q: "Which three things make a good first prompt?",
        a: [
          "Task, audience and format",
          "Only a single keyword",
          "Your password and your name",
          "A very long story with no question",
        ],
        c: 0,
      },
      {
        q: "Why start a new chat when you change topic?",
        a: [
          "Old context can confuse the answer",
          "The app deletes your account otherwise",
          "It makes the answer cost money",
          "Chats can only hold one message",
        ],
        c: 0,
      },
      {
        q: "Where does a flashcard app you ask Claude for open?",
        a: [
          "In an Artifact panel beside the chat",
          "In a separate email",
          "On the Anthropic website only",
          "It cannot be created",
        ],
        c: 0,
      },
      {
        q: "What can happen if you sign up with Google one day and email the next?",
        a: [
          "You can end up with two separate accounts",
          "Your plan is upgraded",
          "Both apps merge",
          "Nothing at all",
        ],
        c: 0,
      },
      {
        q: "After a deep research report, what should you do before quoting it?",
        a: [
          "Open the sources and confirm the key points",
          "Copy it straight into your assignment",
          "Ask the assistant if it is sure",
          "Delete the links",
        ],
        c: 0,
      },
    ];
    var i = 0,
      score = 0;
    // Shuffle option order on each question so the right answer is not always first.
    function shuffle(n) {
      var idx = [0, 1, 2, 3];
      for (var k = 3; k > 0; k--) {
        var j = Math.floor(Math.random() * (k + 1));
        var t = idx[k];
        idx[k] = idx[j];
        idx[j] = t;
      }
      return idx;
    }
    function render() {
      if (i >= Q.length) {
        box.innerHTML =
          '<p class="quiz-q">You scored ' +
          score +
          " out of " +
          Q.length +
          ".</p><p>" +
          (score >= 4
            ? "Great work. You are ready to try both apps."
            : "Good start. Skim the steps again and have another go.") +
          '</p><button type="button" class="btn btn-brand" id="quiz-again">Try again</button>';
        document.getElementById("quiz-again").onclick = function () {
          i = 0;
          score = 0;
          render();
        };
        return;
      }
      var item = Q[i],
        order = shuffle();
      var h =
        '<div class="quiz-meta"><span>Question ' +
        (i + 1) +
        " of " +
        Q.length +
        "</span><span>Score: " +
        score +
        '</span></div><p class="quiz-q">' +
        item.q +
        "</p>";
      order.forEach(function (o) {
        h += '<button type="button" class="quiz-opt" data-o="' + o + '">' + item.a[o] + "</button>";
      });
      box.innerHTML = h + '<div id="quiz-fb" role="status" aria-live="polite"></div>';
      box.querySelectorAll(".quiz-opt").forEach(function (b) {
        b.onclick = function () {
          var right = +b.dataset.o === item.c;
          if (right) score++;
          box.querySelectorAll(".quiz-opt").forEach(function (x) {
            x.disabled = true;
            if (+x.dataset.o === item.c) x.classList.add("correct");
          });
          if (!right) b.classList.add("wrong");
          var fb = document.getElementById("quiz-fb");
          fb.innerHTML =
            '<p class="mt-3 mb-2">' +
            (right ? "Correct!" : "Not quite. The highlighted answer is right.") +
            '</p><button type="button" class="btn btn-brand btn-sm" id="quiz-next">' +
            (i === Q.length - 1 ? "See my score" : "Next question") +
            "</button>";
          document.getElementById("quiz-next").onclick = function () {
            i++;
            render();
          };
          document.getElementById("quiz-next").focus();
        };
      });
    }
    render();
  }

  /* ---------- Mock feedback form (prototype: nothing is sent) ---------- */
  var form = document.getElementById("helpful-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("form-note");
      var v = form.querySelector('input[name="helpful"]:checked');
      note.className = "mt-3 mb-0 fw-semibold";
      if (!v) {
        note.textContent = "Please choose an answer first.";
        return;
      }
      note.textContent = "Thank you! This is only a prototype, so nothing was sent or saved.";
      form.reset();
    });
  }
})();
