/* Tương tác chung: giao diện sáng/tối, mục lục bên, bài tập, tiến độ học. */
(function () {
  "use strict";
  var KEY_THEME = "se-theme";
  var doneKey = function (n) { return "se-done-" + n; };

  /* ---- Sáng / tối ---- */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var b = document.getElementById("theme-btn");
    if (b) b.textContent = t === "dark" ? "☀" : "☾";
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY_THEME); } catch (e) {}
  applyTheme(saved || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(document.documentElement.getAttribute("data-theme"));
    var tb = document.getElementById("theme-btn");
    if (tb) tb.addEventListener("click", function () {
      var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(t);
      try { localStorage.setItem(KEY_THEME, t); } catch (e) {}
    });

    renderHome();
    if (document.querySelector("main.lesson")) initLesson();
  });

  /* ---- Trang mục lục ---- */
  function isDone(n) { try { return localStorage.getItem(doneKey(n)) === "1"; } catch (e) { return false; } }

  function renderHome() {
    var box = document.getElementById("lesson-list");
    if (!box || !window.COURSE) return;
    box.innerHTML = COURSE.lessons.map(function (l) {
      var ready = l.status === "ready";
      var st = ready ? (isDone(l.n) ? '<span class="status done">✓ Đã học</span>' : '<span class="status ready">Vào học →</span>')
                     : '<span class="status soon">Đang soạn</span>';
      var inner =
        '<div class="n"><small>BUỔI</small>' + l.n + '</div>' +
        '<div><div class="t">' + l.vi + ' <span class="en">· ' + l.en + '</span></div>' +
        '<div class="q">' + l.q + '</div>' +
        '<div class="topics">' + l.topics.map(function (t) { return "<span>" + t + "</span>"; }).join("") + '</div></div>' + st;
      return ready ? '<a class="lesson-card" href="' + l.file + '">' + inner + '</a>'
                   : '<div class="lesson-card soon">' + inner + '</div>';
    }).join("");
  }

  /* ---- Trang bài học ---- */
  function initLesson() {
    var main = document.querySelector("main.lesson");
    var n = parseInt(document.body.getAttribute("data-lesson"), 10);

    // Mục lục bên (mobile)
    var tt = document.getElementById("toc-btn");
    if (tt) tt.addEventListener("click", function () { document.body.classList.toggle("toc-open"); });
    document.querySelectorAll(".sidebar a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("toc-open"); });
    });

    // Đánh dấu mục đang đọc + thanh tiến độ
    var links = Array.prototype.slice.call(document.querySelectorAll(".sidebar a[href^='#']"));
    var targets = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
    var bar = document.querySelector(".read-progress");
    function onScroll() {
      var y = window.scrollY + 100, idx = -1;
      targets.forEach(function (t, i) { if (t && t.offsetTop <= y) idx = i; });
      links.forEach(function (a, i) { a.classList.toggle("active", i === idx); });
      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + "%";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    main.querySelectorAll(".quiz").forEach(initQuiz);
    main.querySelectorAll(".sorter").forEach(initSorter);

    // Hoàn thành buổi học
    var db = document.getElementById("done-btn");
    function paintDone() { if (db) db.textContent = isDone(n) ? "✓ Đã đánh dấu học xong (bấm để bỏ)" : "Đánh dấu đã học xong buổi này"; }
    if (db) db.addEventListener("click", function () {
      try { isDone(n) ? localStorage.removeItem(doneKey(n)) : localStorage.setItem(doneKey(n), "1"); } catch (e) {}
      paintDone();
    });
    paintDone();

    // Nút bài trước / bài sau
    var nav = document.getElementById("lesson-nav");
    if (nav && window.COURSE) {
      var ls = COURSE.lessons, i = ls.findIndex(function (l) { return l.n === n; });
      var prev = ls[i - 1], next = ls[i + 1];
      function cell(l, cls, dir) {
        if (!l) return '<a class="' + cls + '" href="index.html"><span class="dir">' + dir + '</span>Mục lục</a>';
        var label = '<span class="dir">' + dir + '</span>Buổi ' + l.n + ': ' + l.vi;
        return l.status === "ready" ? '<a class="' + cls + '" href="' + l.file + '">' + label + '</a>'
                                    : '<span class="' + cls + '">' + label + ' <em>(đang soạn)</em></span>';
      }
      nav.innerHTML = cell(prev, "prev", "← Buổi trước") + cell(next, "next", "Buổi sau →");
    }
  }

  /* Câu hỏi chọn một đáp án.
     <div class="exercise quiz" data-answer="b"> ... <button class="opt" data-opt="a" data-why="...">
     <div class="explain" hidden>giải thích chung khi đúng</div> */
  function initQuiz(q) {
    var ans = q.getAttribute("data-answer");
    var explain = q.querySelector(".explain");
    var fb = document.createElement("div");
    fb.className = "feedback"; fb.hidden = true;
    q.appendChild(fb);
    q.querySelectorAll("button.opt").forEach(function (b) {
      b.addEventListener("click", function () {
        var ok = b.getAttribute("data-opt") === ans;
        b.classList.add(ok ? "right" : "wrong");
        fb.hidden = false;
        fb.className = "feedback " + (ok ? "right" : "wrong");
        var why = b.getAttribute("data-why") || "";
        fb.innerHTML = ok
          ? '<b class="v">Đúng.</b>' + (explain ? explain.innerHTML : why)
          : '<b class="v">Chưa đúng, thử lại nhé.</b>' + why;
      });
    });
  }

  /* Bài phân loại: mỗi mục chọn một nhóm.
     <div class="exercise sorter" data-cats="A|B|C"> <div class="item" data-ans="0"><div class="text">..</div><div class="why">..</div></div> */
  function initSorter(s) {
    var cats = s.getAttribute("data-cats").split("|");
    var items = Array.prototype.slice.call(s.querySelectorAll(".item"));
    var score = document.createElement("div");
    score.className = "score";
    s.appendChild(score);
    function update() {
      var d = items.filter(function (it) { return it.classList.contains("done"); }).length;
      var first = items.filter(function (it) { return it.getAttribute("data-first") === "1"; }).length;
      score.innerHTML = "Đã xong " + d + "/" + items.length +
        (d === items.length ? " · đúng ngay lần đầu " + first + "/" + items.length : "") +
        '<button class="btn-reset" type="button">làm lại</button>';
      score.querySelector(".btn-reset").onclick = reset;
    }
    function reset() {
      items.forEach(function (it) {
        it.classList.remove("done", "tried"); it.removeAttribute("data-first");
        it.querySelectorAll(".choices button").forEach(function (b) { b.className = ""; b.disabled = false; });
      });
      update();
    }
    items.forEach(function (it) {
      var ans = parseInt(it.getAttribute("data-ans"), 10);
      var why = it.querySelector(".why");
      var ch = document.createElement("div");
      ch.className = "choices";
      cats.forEach(function (c, i) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = c;
        b.addEventListener("click", function () {
          if (it.classList.contains("done")) return;
          if (i === ans) {
            if (!it.classList.contains("tried")) it.setAttribute("data-first", "1");
            b.className = "right"; it.classList.add("done");
            ch.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          } else {
            b.className = "wrong"; it.classList.add("tried");
          }
          update();
        });
        ch.appendChild(b);
      });
      it.insertBefore(ch, why || null);
    });
    update();
  }
})();
