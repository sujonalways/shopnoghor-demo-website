/* ==========================================================================
   স্বপ্নঘর ইভেন্টস — মূল জাভাস্ক্রিপ্ট ফাইল (Vanilla JS)
   ========================================================================== */
(function () {
    "use strict";

    // ১. বাংলা সংখ্যা রূপান্তর ফাংশন
    function bn(n) {
        return Number(n).toLocaleString("bn-BD");
    }

    function dig(s) {
        return s.replace(/[০-৯]/g, function (c) {
            return "০১২৩৪৫৬৭৮৯".indexOf(c);
        });
    }

    // ২. উপরের ঘোষণা বার বন্ধ করা
    var bar = document.getElementById("bar");
    var barClose = document.getElementById("barClose");
    if (bar && barClose) {
        barClose.addEventListener("click", function () {
            bar.remove();
        });
    }

    // ৩. স্টিকি হেডার শ্যাডো ও মোবাইল মেনু
    var header = document.getElementById("header");
    var bg = document.getElementById("bg");
    var mn = document.getElementById("menu");

    window.addEventListener("scroll", function () {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 12);
        }
    }, { passive: true });

    function closeMenu() {
        if (!mn || !bg) return;
        mn.classList.remove("open");
        bg.setAttribute("aria-expanded", "false");
        bg.textContent = "☰";
    }

    if (bg && mn) {
        bg.addEventListener("click", function () {
            var o = mn.classList.toggle("open");
            bg.setAttribute("aria-expanded", String(o));
            bg.textContent = o ? "×" : "☰";
        });

        mn.addEventListener("click", function (e) {
            if (e.target.tagName === "A") {
                closeMenu();
            }
        });

        document.addEventListener("click", function (e) {
            if (mn.classList.contains("open") && !mn.contains(e.target) && e.target !== bg) {
                closeMenu();
            }
        });
    }

    // ৪. হিরো ব্যাকগ্রাউন্ড ছবি (মূল রঙ ও গ্রেডিয়েন্ট অপরিবর্তিত)
    var hi = new Image();
    hi.onload = function () {
        var h = document.getElementById("home");
        if (h) {
            h.style.backgroundImage = "linear-gradient(#0b241bcc,#3d1620cc),url(images/hero.jpg)";
            h.style.backgroundSize = "cover";
            h.style.backgroundPosition = "center";
        }
    };
    hi.src = "images/hero.jpg";

    // ৫. ছবির ব্যাকআপ আর্টওয়ার্ক ও Lazy Loading (আগের tones রঙ অপরিবর্তিত)
    var tones = [
        ["#7a1f2b", "#e0a63b"],
        ["#12382a", "#e8c98a"],
        ["#a3452a", "#f3d9a4"],
        ["#2c3e63", "#d9b26a"],
        ["#5b2a55", "#f0cf8e"],
        ["#1c4d39", "#e0a63b"]
    ];

    function art(k) {
        var m = k % 6;
        var a = tones[m][1];
        var o = "";
        var j, x, y;

        if (m === 0) {
            o += '<path d="M110 300V130a90 90 0 01180 0v170" fill="none" stroke="' + a + '" stroke-width="9"/>';
            for (j = 0; j <= 8; j++) {
                x = 200 - 90 * Math.cos((j * Math.PI) / 8);
                y = 130 - 90 * Math.sin((j * Math.PI) / 8);
                o += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + a + '" opacity=".85"/>';
            }
        } else if (m === 1) {
            o += '<path d="M200 0v60M150 150l50-90 50 90z" stroke="' + a + '" stroke-width="4" fill="' + a + '" fill-opacity=".25"/>';
            for (j = 0; j < 5; j++) {
                o += '<circle cx="' + (140 + j * 30) + '" cy="' + (165 + (j % 2) * 14) + '" r="9" fill="' + a + '"/>';
            }
        } else if (m === 2) {
            for (j = 0; j < 14; j++) {
                o += '<circle cx="' + (j * 30) + '" cy="' + (70 + 24 * Math.sin(j / 2)) + '" r="13" fill="' + a + '" opacity=".9"/>';
                o += '<circle cx="' + (j * 30 + 15) + '" cy="' + (150 + 24 * Math.sin(j / 2 + 1)) + '" r="10" fill="' + a + '" opacity=".6"/>';
            }
        } else if (m === 3) {
            for (j = 1; j < 5; j++) {
                o += '<circle cx="200" cy="150" r="' + (j * 30) + '" fill="none" stroke="' + a + '" stroke-width="3" stroke-dasharray="' + (4 + j * 3) + ' 7"/>';
            }
            o += '<circle cx="200" cy="150" r="12" fill="' + a + '"/>';
        } else if (m === 4) {
            for (j = 0; j < 6; j++) {
                x = 60 + j * 56;
                y = 90 + (j % 3) * 34;
                o += '<ellipse cx="' + x + '" cy="' + y + '" rx="24" ry="30" fill="' + a + '" opacity="' + (0.5 + (j % 3) * 0.2) + '"/>';
                o += '<path d="M' + x + ' ' + (y + 30) + 'q-8 60 10 120" stroke="' + a + '" fill="none"/>';
            }
        } else {
            for (j = 0; j < 5; j++) {
                o += '<path d="M200 0L' + (j * 100 - 20) + ' 300h70z" fill="' + a + '" opacity=".18"/>';
            }
        }

        return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">' + o + "</svg>";
    }

    function tile(el, i) {
        var t = tones[i % 6];
        var altText = el.dataset.alt || "স্বপ্নঘর ইভেন্টস ডেকোরেশন";
        el.innerHTML =
            '<i style="background:linear-gradient(135deg,' + t[0] + ',#0b1f17)">' +
            art(i) +
            (el.dataset.m
                ? '<img src="images/' + el.dataset.m + '.jpg" alt="' + altText + '" loading="lazy" decoding="async" onerror="this.remove()">'
                : "") +
            "</i>";
    }

    var io = new IntersectionObserver(
        function (es) {
            es.forEach(function (e) {
                if (e.isIntersecting) {
                    var el = e.target;
                    var k = +el.dataset.i;
                    tile(el, k);
                    requestAnimationFrame(function () {
                        el.classList.add("ok");
                    });
                    io.unobserve(el);
                }
            });
        },
        { rootMargin: "200px" }
    );

    function ph(tag, cls, i, im, altText) {
        var d = document.createElement(tag || "div");
        d.className = "ph " + (cls || "");
        d.dataset.i = i;
        d.dataset.m = im || "";
        d.dataset.alt = altText || "";
        io.observe(d);
        return d;
    }

    // ৬. হিরোর নিচের ৩ ছবির স্ট্রিপ
    var st = document.getElementById("strip");
    var stripAlts = [
        "বিয়ের মঞ্চ ও ফুলের সাজ — স্বপ্নঘর ইভেন্টস",
        "গায়ে হলুদের স্টেজ ডেকোরেশন — স্বপ্নঘর ইভেন্টস",
        "রিসেপশন ও আলোকসজ্জা — স্বপ্নঘর ইভেন্টস"
    ];
    if (st) {
        stripAlts.forEach(function (altText, i) {
            st.appendChild(ph("div", "", i, "strip-" + (i + 1), altText));
        });
    }

    // ৭. সার্ভিস কার্ড ও ক্যাটাগরি ফিল্টার
    var S = [
        ["বিয়ে", "w"],
        ["রিসেপশন", "w"],
        ["গায়ে হলুদ", "w"],
        ["মেহেদী", "w"],
        ["বার্থডে পার্টি", "p"],
        ["অ্যানিভার্সারি", "p"],
        ["কর্পোরেট কনফারেন্স", "c"],
        ["প্রোডাক্ট লঞ্চ", "c"],
        ["ফটোগ্রাফি", "m"],
        ["সিনেমাটোগ্রাফি", "m"],
        ["ক্যাটারিং", "m"],
        ["স্টেজ ও ডেকোর", "w"]
    ];
    var SL = [
        "wedding", "reception", "holud", "mehendi",
        "birthday", "anniversary", "conference", "launch",
        "photography", "cinematography", "catering", "stage"
    ];
    var sv = document.getElementById("sv");

    if (sv) {
        S.forEach(function (s, i) {
            var c = document.createElement("article");
            c.className = "card";
            c.dataset.c = s[1];
            c.appendChild(ph("div", "", i, SL[i], s[0] + " — স্বপ্নঘর ইভেন্টস"));

            var t = document.createElement("div");
            t.className = "t";
            t.innerHTML = "<h3>" + s[0] + "</h3><small>বিস্তারিত দেখুন</small>";
            c.appendChild(t);
            sv.appendChild(c);
        });
    }

    document.querySelectorAll(".chip").forEach(function (b) {
        b.addEventListener("click", function () {
            document.querySelectorAll(".chip").forEach(function (x) {
                x.setAttribute("aria-pressed", String(x === b));
            });
            if (!sv) return;
            sv.querySelectorAll(".card").forEach(function (c) {
                c.style.display = b.dataset.c === "all" || c.dataset.c === b.dataset.c ? "" : "none";
            });
        });
    });

    // ৮. গ্যালারি গ্রিড ও লাইটবক্স (Gallery & Lightbox)
    var ms = document.getElementById("ms");
    var galleryCaptions = [
        "আমাদের তোলা মুহূর্ত ১ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ২ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ৩ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ৪ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ৫ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ৬ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ৭ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ৮ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ৯ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ১০ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ১১ — স্বপ্নঘর ইভেন্টস",
        "আমাদের তোলা মুহূর্ত ১২ — স্বপ্নঘর ইভেন্টস"
    ];

    var lightbox = document.getElementById("lightbox");
    var lbStage = document.getElementById("lbStage");
    var lbCaption = document.getElementById("lbCaption");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");
    var currentIndex = 0;
    var lastTrigger = null;

    function showSlide(index) {
        if (!lbStage || !lbCaption) return;
        currentIndex = (index + galleryCaptions.length) % galleryCaptions.length;
        var t = tones[currentIndex % 6];

        lbStage.innerHTML = "";
        lbStage.style.background = "linear-gradient(135deg," + t[0] + ",#0b1f17)";
        lbStage.insertAdjacentHTML("beforeend", art(currentIndex));

        var img = document.createElement("img");
        img.src = "images/gallery-" + (currentIndex + 1) + ".jpg";
        img.alt = galleryCaptions[currentIndex];
        img.addEventListener("error", function () {
            img.remove();
        });
        lbStage.appendChild(img);
        lbCaption.textContent = galleryCaptions[currentIndex];
    }

    function openLightbox(index, triggerEl) {
        if (!lightbox) return;
        lastTrigger = triggerEl || document.activeElement;
        showSlide(index);
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
        if (!lightbox || !lightbox.classList.contains("open")) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastTrigger && typeof lastTrigger.focus === "function") {
            lastTrigger.focus();
        }
    }

    if (ms) {
        galleryCaptions.forEach(function (caption, i) {
            var btn = ph("button", "", i, "gallery-" + (i + 1), caption);
            btn.type = "button";
            btn.setAttribute("aria-label", caption + " বড় করে দেখুন");
            btn.addEventListener("click", function () {
                openLightbox(i, btn);
            });
            ms.appendChild(btn);
        });
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { showSlide(currentIndex - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { showSlide(currentIndex + 1); });
    if (lightbox) {
        lightbox.addEventListener("click", function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            closeMenu();
            closeLightbox();
        } else if (lightbox && lightbox.classList.contains("open")) {
            if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
            if (e.key === "ArrowRight") showSlide(currentIndex + 1);
        }
    });

    // ৯. ৬৪ জেলার তালিকা
    var ds = document.getElementById("ds");
    if (ds) {
        [
            "ঢাকা", "চট্টগ্রাম", "সিলেট", "রাজশাহী", "খুলনা",
            "বরিশাল", "রংপুর", "ময়মনসিংহ", "কুমিল্লা", "গাজীপুর",
            "নারায়ণগঞ্জ", "কক্সবাজার", "বগুড়া", "যশোর", "এবং আরও ৫০টি জেলা"
        ].forEach(function (d) {
            var s = document.createElement("span");
            s.textContent = d;
            ds.appendChild(s);
        });
    }

    // ১০. বাজেট ও প্যাকেজ সাজেশন
    var bd = document.getElementById("bd");
    var sug = document.getElementById("sug");
    var ev = document.getElementById("ev");
    var vn = document.getElementById("vn");
    var go = document.getElementById("go");

    function upd() {
        if (!bd || !sug) return;
        var v = parseInt(dig(bd.value).replace(/\D/g, ""), 10) || 0;
        var p = v < 150000 ? "ঘরোয়া আয়োজন" : v < 450000 ? "পুরো উৎসব" : "রাজকীয় আয়োজন";
        sug.textContent = "এই বাজেটে আমাদের সাজেশন: " + p + " প্যাকেজ";
    }

    if (bd) {
        bd.addEventListener("input", upd);
        upd();
    }

    if (go && ev && vn && bd) {
        go.addEventListener("click", function () {
            var m = "আসসালামু আলাইকুম, আমার " + ev.value + " " + vn.value + " হবে। বাজেট " + bd.value + " টাকা। প্যাকেজ সাজিয়ে দিন।";
            window.open("https://wa.me/8801700000000?text=" + encodeURIComponent(m), "_blank", "noopener");
        });
    }

    // ১১. পরিসংখ্যান কাউন্টার অ্যানিমেশন
    var co = new IntersectionObserver(
        function (es) {
            es.forEach(function (e) {
                if (!e.isIntersecting) return;
                var el = e.target;
                var n = +el.dataset.n;
                var t0 = performance.now();
                (function f(t) {
                    var k = Math.min((t - t0) / 1200, 1);
                    el.textContent = bn(Math.round(n * k)) + (k === 1 ? "+" : "");
                    if (k < 1) requestAnimationFrame(f);
                })(t0);
                co.unobserve(el);
            });
        },
        { threshold: 0.5 }
    );
    document.querySelectorAll("[data-n]").forEach(function (e) {
        co.observe(e);
    });

    // ১২. হালকা স্ক্রল রিভিল অ্যানিমেশন
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
        var ro = new IntersectionObserver(
            function (es) {
                es.forEach(function (e) {
                    if (e.isIntersecting) {
                        e.target.classList.add("visible");
                        ro.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );
        reveals.forEach(function (el) {
            ro.observe(el);
        });
    } else {
        reveals.forEach(function (el) {
            el.classList.add("visible");
        });
    }

    // ১৩. বুকিং ফর্ম ভ্যালিডেশন
    var fm = document.getElementById("fm");
    var okm = document.getElementById("okm");
    if (fm) {
        fm.addEventListener("submit", function (e) {
            e.preventDefault();
            var ok = true;
            [
                ["n", function (v) { return v.trim().length > 1; }, "নাম লিখুন"],
                ["p", function (v) { return /^01\d{9}$/.test(dig(v).replace(/[\s-]/g, "")); }, "সঠিক মোবাইল নম্বর দিন (১১ সংখ্যা)"],
                ["d", function (v) { return Boolean(v); }, "তারিখ বেছে নিন"]
            ].forEach(function (r) {
                var i = document.getElementById(r[0]);
                if (!i) return;
                var g = r[1](i.value);
                if (i.nextElementSibling) i.nextElementSibling.textContent = g ? "" : r[2];
                if (!g) ok = false;
            });

            if (ok && okm) {
                okm.style.display = "block";
                fm.reset();
            }
        });
    }
})();
