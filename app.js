(function () {
  "use strict";
  var KEY = "pcbuild-checklist-v1";
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { state = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  var pages = Array.prototype.slice.call(document.querySelectorAll("section.page"));
  // убираем id у секций, чтобы браузер не прокручивал к якорю сам
  pages.forEach(function (p) { p.dataset.pid = p.id; p.removeAttribute("id"); });
  var nav = document.getElementById("nav");
  var main = document.querySelector("main");

  // ---- checklist items: give each a stable id and a checkbox ----
  pages.forEach(function (p) {
    var i = 0;
    p.querySelectorAll("ul.check li").forEach(function (li) {
      var id = p.dataset.pid + ":" + (li.dataset.id || i++);
      li.dataset.key = id;
      var box = document.createElement("span"); box.className = "box";
      var txt = document.createElement("span"); txt.className = "txt";
      while (li.firstChild) txt.appendChild(li.firstChild);
      li.appendChild(box); li.appendChild(txt);
      li.setAttribute("role", "checkbox"); li.tabIndex = 0;
      if (state[id]) li.classList.add("on");
      li.setAttribute("aria-checked", !!state[id]);
      function toggle(e) {
        if (e.target.closest("a")) return;
        state[id] = !state[id]; if (!state[id]) delete state[id];
        li.classList.toggle("on", !!state[id]);
        li.setAttribute("aria-checked", !!state[id]);
        save(); refresh();
      }
      li.addEventListener("click", toggle);
      li.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(e); } });
    });
  });

  // ---- build navigation ----
  var lastGroup = null;
  pages.forEach(function (p, idx) {
    var g = p.dataset.group;
    if (g && g !== lastGroup) {
      var gd = document.createElement("div"); gd.className = "grp"; gd.textContent = g; nav.appendChild(gd); lastGroup = g;
    }
    var a = document.createElement("a");
    a.href = "#" + p.dataset.pid; a.dataset.page = p.dataset.pid;
    a.innerHTML = '<span class="n">' + idx + '</span><span></span><span class="pc"></span>';
    a.children[1].textContent = p.dataset.title;
    nav.appendChild(a);
  });

  // ---- pagers ----
  pages.forEach(function (p, idx) {
    var d = document.createElement("div"); d.className = "pager";
    if (idx > 0) {
      var pr = pages[idx - 1];
      d.innerHTML += '<a class="prev" href="#' + pr.dataset.pid + '"><small>← Назад</small>' + pr.dataset.title + "</a>";
    }
    if (idx < pages.length - 1) {
      var nx = pages[idx + 1];
      d.innerHTML += '<a class="next" href="#' + nx.dataset.pid + '"><small>Дальше →</small>' + nx.dataset.title + "</a>";
    }
    p.appendChild(d);
  });

  function refresh() {
    var total = 0, done = 0;
    pages.forEach(function (p) {
      var items = p.querySelectorAll("ul.check li");
      var t = items.length, d = p.querySelectorAll("ul.check li.on").length;
      total += t; done += d;
      var a = nav.querySelector('a[data-page="' + p.dataset.pid + '"]');
      if (!a) return;
      a.querySelector(".pc").textContent = t ? d + "/" + t : "";
      a.classList.toggle("done", t > 0 && d === t);
    });
    var pct = total ? Math.round(done / total * 100) : 0;
    document.getElementById("barFill").style.width = pct + "%";
    document.getElementById("pctTxt").textContent = done + " / " + total + " (" + pct + "%)";
    // summary on checklist page
    var sum = document.getElementById("summary");
    if (sum) {
      sum.innerHTML = "";
      pages.forEach(function (p) {
        var items = p.querySelectorAll("ul.check li"); if (!items.length) return;
        var d = p.querySelectorAll("ul.check li.on").length;
        var tr = document.createElement("tr");
        tr.innerHTML = '<td><a href="#' + p.dataset.pid + '"></a></td><td>' + d + " / " + items.length + "</td><td>" +
          (d === items.length ? '<span style="color:var(--ok)">✔ готово</span>' : '<span style="color:var(--muted)">в процессе</span>') + "</td>";
        tr.querySelector("a").textContent = p.dataset.title;
        sum.appendChild(tr);
      });
    }
  }

  // ---- router ----
  function show() {
    var id = (location.hash || "").slice(1);
    var target = pages.filter(function (p) { return p.dataset.pid === id; })[0] || pages[0];
    pages.forEach(function (p) { p.classList.toggle("active", p === target); });
    nav.querySelectorAll("a").forEach(function (a) { a.classList.toggle("active", a.dataset.page === target.dataset.pid); });
    document.title = target.dataset.title + " — Сборка ПК";
    nav.classList.remove("open");
    window.scrollTo(0, 0);
    setTimeout(function () { window.scrollTo(0, 0); }, 0);
  }
  window.addEventListener("hashchange", show);
  document.getElementById("burger").addEventListener("click", function () { nav.classList.toggle("open"); });

  // ---- reset ----
  var rb = document.getElementById("resetAll");
  if (rb) rb.addEventListener("click", function () {
    if (!window.confirm || window.confirm("Сбросить все отметки чеклиста?")) {
      state = {}; save();
      document.querySelectorAll("ul.check li.on").forEach(function (li) { li.classList.remove("on"); li.setAttribute("aria-checked", false); });
      refresh();
    }
  });

  // ---- motherboard map interactivity ----
  var info = document.getElementById("hdrInfo");
  document.querySelectorAll(".hdr").forEach(function (g) {
    g.addEventListener("click", function () {
      document.querySelectorAll(".hdr.sel").forEach(function (x) { x.classList.remove("sel"); });
      g.classList.add("sel");
      var row = document.querySelector('tr[data-h="' + g.dataset.h + '"]');
      if (info && row) {
        info.innerHTML = "<b>" + row.cells[0].innerHTML + "</b> — " + row.cells[1].innerHTML + "<br><span style='color:var(--muted)'>" + row.cells[2].innerHTML + "</span>";
      }
    });
  });

  refresh(); show();
})();
