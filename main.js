(function () {
  var d = document,
    h = d.documentElement,
    S = window.SITE,
    $ = function (s, r) {
      return (r || d).querySelector(s);
    },
    $$ = function (s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    };
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function n(i) {
    return String(i).replace(/\d/g, function (x) {
      return AR[x];
    });
  }
  function esc(t) {
    var e = d.createElement("i");
    e.textContent = t;
    return e.innerHTML;
  }
  var ARW =
    '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  /* render */
  var cards = $("#cards");
  if (cards) {
    cards.innerHTML = S.students
      .map(function (s, i) {
        return (
          '<article class="card rv" style="--i:' +
          i +
          '"><span class="num" aria-hidden="true">' +
          n(i + 1) +
          "</span><h3><bdi>" +
          esc(s.name) +
          "</bdi></h3><p>" +
          esc(s.title) +
          '</p><a class="btn btn-ghost" href="student.html?s=' +
          s.id +
          '">عرض البحث ' +
          ARW +
          "</a></article>"
        );
      })
      .join("");
  }
  var pg = $("#research");
  if (pg) {
    var id = new URLSearchParams(location.search).get("s"),
      k = S.students.findIndex(function (s) {
        return s.id === id;
      });
    if (k < 0) k = 0;
    var s = S.students[k],
      p = S.students[k - 1],
      nx = S.students[k + 1];
    d.title = s.name + " | " + S.name;
    var sec = function (t, b, i) {
      return (
        '<section class="rs rv" style="--i:0"><h2>' +
        t +
        "</h2>" +
        b +
        "</section>"
      );
    };
    pg.innerHTML =
      '<div class="r-head"><h1>' +
      esc(s.title) +
      '</h1><div class="info"><span class="chip ltr">' +
      esc(s.name) +
      '</span><span class="chip">بحث ' +
      n(k + 1) +
      " من " +
      n(S.students.length) +
      "</span></div></div>" +
      sec("سؤال البحث", "<p>" + esc(s.question) + "</p>") +
      sec("الملخص", "<p>" + esc(s.abstract) + "</p>") +
      sec("المنهجية", "<p>" + esc(s.methodology) + "</p>") +
      sec("أهم النتائج", "<p>" + esc(s.findings) + "</p>") +
      '<section class="rs rv"><h2>الكلمات المفتاحية</h2><div class="tags">' +
      s.keywords
        .map(function (t, i) {
          return (
            '<span class="tag rv fade" style="--i:' +
            (i + 1) +
            '">' +
            esc(t) +
            "</span>"
          );
        })
        .join("") +
      "</div></section>" +
      '<section class="rs rv slide"><h2>المراجع</h2><ol class="refs">' +
      s.references
        .map(function (t, i) {
          return (
            '<li class="rv fade" style="--i:' +
            (i + 1) +
            '">' +
            esc(t) +
            "</li>"
          );
        })
        .join("") +
      "</ol></section>" +
      '<nav class="pn" aria-label="التنقل بين الأبحاث">' +
      (p
        ? '<a class="btn btn-ghost" href="student.html?s=' +
          p.id +
          '" rel="prev">السابق</a>'
        : "<span></span>") +
      (nx
        ? '<a class="btn btn-primary" href="student.html?s=' +
          nx.id +
          '" rel="next">التالي ' +
          ARW +
          "</a>"
        : '<a class="btn btn-ghost" href="index.html#students">كل الأبحاث</a>') +
      "</nav>";
  }
  /* theme */
  var tb = $("#theme");
  function setT(t) {
    h.setAttribute("data-theme", t);
    tb && tb.setAttribute("aria-pressed", t === "dark");
  }
  tb &&
    (setT(h.getAttribute("data-theme") || "light"),
    (tb.onclick = function () {
      var t = h.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setT(t);
      try {
        localStorage.setItem("theme", t);
      } catch (e) {}
    }));
  /* reveal once */
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  $$(".rv,.sec-h,footer").forEach(function (e) {
    io.observe(e);
  });
  /* nav: scroll state, progress, top */
  var nav = $(".nav"),
    pr = $(".progress"),
    top = $(".top"),
    tick = false;
  function upd() {
    var y = scrollY,
      m = h.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 8);
    pr.style.transform = "scaleX(" + (m > 0 ? y / m : 0) + ")";
    top.classList.toggle("show", y > 600);
    tick = false;
  }
  addEventListener(
    "scroll",
    function () {
      if (!tick) {
        tick = true;
        requestAnimationFrame(upd);
      }
    },
    { passive: true },
  );
  upd();
  top.onclick = function () {
    scrollTo({ top: 0 });
  };
  /* mobile menu */
  var lk = $(".links"),
    bg = $(".burger");
  bg.onclick = function () {
    var o = lk.classList.toggle("open");
    bg.setAttribute("aria-expanded", o);
  };
  $$(".links a").forEach(function (a) {
    a.addEventListener("click", function () {
      lk.classList.remove("open");
      bg.setAttribute("aria-expanded", "false");
    });
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") lk.classList.remove("open");
  });
  /* active section */
  var secs = $$("main section[id]");
  if (secs.length) {
    var ao = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            $$(".links a").forEach(function (a) {
              a.classList.toggle(
                "active",
                a.getAttribute("href") === "#" + e.target.id,
              );
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secs.forEach(function (x) {
      ao.observe(x);
    });
  } else {
    var c = $('.links a[href*="students"]');
    c && c.classList.add("active");
  }
})();
