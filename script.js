// SECTION E - COMPETENCY FILTERS

document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".competency-filter");
    const skillRows = document.querySelectorAll(".skill-row");
    const categoryRows = document.querySelectorAll(".category-row");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // Show or hide skill rows
            skillRows.forEach(row => {
                const category = row.dataset.category;

                row.style.display =
                    selectedCategory === "all" ||
                    category === selectedCategory
                    ? ""
                    : "none";
            });

            // Show or hide category headings
            categoryRows.forEach(row => {
                const category = row.dataset.category;

                row.style.display =
                    selectedCategory === "all" ||
                    category === selectedCategory
                    ? ""
                    : "none";
            });

        });

    });

});

document.addEventListener("DOMContentLoaded", () => {

    const skillRows = document.querySelectorAll(".skill-row");

    skillRows.forEach((row, index) => {

        const firstCell = row.cells[0];
        const evidence = row.cells[2].innerText.trim();
        const improvement = row.cells[3].innerText.trim();

        // Create expand button
        const button = document.createElement("button");

        button.className = "skill-detail-button";
        button.innerHTML = "+ View Details";
        button.type = "button";
        button.setAttribute("aria-expanded", "false");

        firstCell.appendChild(button);

        // Create expandable detail row
        const detailRow = document.createElement("tr");

        detailRow.className = "skill-detail-row";
        detailRow.hidden = true;

        detailRow.innerHTML = `
            <td colspan="4">
                <div class="skill-detail-content">

                    <div>
                        <h4>Practical Evidence</h4>
                        <p>${escapeHTML(evidence)}</p>
                    </div>

                    <div>
                        <h4>Development Focus</h4>
                        <p>${escapeHTML(improvement)}</p>
                    </div>

                </div>
            </td>
        `;

        row.after(detailRow);

        // Toggle details
        button.addEventListener("click", () => {

            const isExpanded = !detailRow.hidden;

            detailRow.hidden = isExpanded;

            button.innerHTML = isExpanded
                ? "+ View Details"
                : "− Hide Details";

            button.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

        });

    });

    // Safely display text inside generated HTML
    function escapeHTML(text) {
        return text.replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

});


// =========================================
// SECTION F - DEVELOPMENT PLAN FILTERS
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const planFilters = document.querySelectorAll(".plan-filter");
    const developmentRows = document.querySelectorAll(".development-row");

    planFilters.forEach((filter) => {

        filter.addEventListener("click", () => {

            // Remove active state from all filters
            planFilters.forEach((button) => {
                button.classList.remove("active");
            });

            // Activate selected filter
            filter.classList.add("active");

            const selectedPhase = filter.dataset.phase;

            // Show or hide table rows
            developmentRows.forEach((row) => {

                const rowPhases = row.dataset.phase.split(" ");

                if (
                    selectedPhase === "all" ||
                    rowPhases.includes(selectedPhase)
                ) {
                    row.classList.remove("hidden");
                } else {
                    row.classList.add("hidden");
                }

            });

        });

    });

});



/* =========================================================
   UI ENHANCEMENTS  (navigation, background, reveal, helpers)
   ========================================================= */
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- NAVIGATION: scroll-spy, progress bar, mobile menu ---------- */
    const nav = document.getElementById("nav");
    const navLinks = document.getElementById("nav-links");
    const toggle = document.querySelector(".nav-toggle");
    const bar = document.getElementById("progress-bar");
    const toTop = document.getElementById("to-top");
    const linkEls = [...navLinks.querySelectorAll("a")];
    const targets = linkEls
        .map(a => document.querySelector(a.getAttribute("href")))
        .filter(Boolean);

    function closeMenu() {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });
    linkEls.forEach(a => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

    function onScroll() {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
        nav.classList.toggle("scrolled", y > 20);
        toTop.classList.toggle("show", y > 700);

        // active section = last one whose top has passed the nav
        let current = null;
        targets.forEach(t => {
            if (t.getBoundingClientRect().top <= 140) current = t;
        });
        linkEls.forEach(a => {
            a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id);
        });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

    /* ---------- CURSOR GLOW + CARD SPOTLIGHT ---------- */
    const glow = document.querySelector(".bg-glow");
    const spotlight = ".card, .career-info-card, .future-info-card, .project-mini-card, .practice-card, " +
        ".readiness-card, .phase-card, .leadership-card, .certification-card, .reflection-card, .overview-card";

    document.addEventListener("pointermove", e => {
        glow.style.setProperty("--gx", e.clientX + "px");
        glow.style.setProperty("--gy", e.clientY + "px");
        const card = e.target.closest && e.target.closest(spotlight);
        if (card) {
            const r = card.getBoundingClientRect();
            card.style.setProperty("--mx", (e.clientX - r.left) + "px");
            card.style.setProperty("--my", (e.clientY - r.top) + "px");
        }
    }, { passive: true });


    /* ---------- TABS + NESTED "READ MORE" (Section C & Section D) ---------- */
    function nestExtras(sec) {
        // expand-dalam-expand: first block stays visible, the rest sits in a nested "Read more"
        sec.querySelectorAll(".accordion-content, .future-card-content, .project-hidden-content").forEach(box => {
            const kids = [...box.children];
            if (kids.length < 2) return;
            const nested = document.createElement("details");
            nested.className = "nested";
            nested.innerHTML = '<summary><span class="more-txt">Read more</span><span class="less-txt">Show less</span></summary>';
            const body = document.createElement("div");
            body.className = "nested-body";
            kids.slice(1).forEach(k => body.appendChild(k));
            nested.appendChild(body);
            box.appendChild(nested);
        });
    }

    function makeTabs(sec, paneSelector, prefix, fixedNames) {
        const panes = [...sec.querySelectorAll(":scope > " + paneSelector)];
        if (panes.length < 2) return;

        const wrap = document.createElement("div");
        wrap.className = "c-tabs";
        const list = document.createElement("div");
        list.className = "c-tablist";
        list.style.setProperty("--n", panes.length);
        list.setAttribute("role", "tablist");
        const count = document.createElement("div");
        count.className = "c-count";
        const body = document.createElement("div");
        body.className = "c-panes";
        panes[0].before(wrap);
        wrap.append(list, count, body);

        const tabs = [], names = [];
        panes.forEach((pane, i) => {
            const labelEl = pane.querySelector(".section-label, .section-eyebrow");
            const parts = ((labelEl && labelEl.textContent) || "").split("/").map(t => t.trim());
            const num = String(i + 1).padStart(2, "0");
            let name = fixedNames ? fixedNames[i] : (parts[1] || (pane.querySelector("h3") || {}).textContent || "");
            names.push(name);

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "c-tab";
            btn.setAttribute("role", "tab");
            btn.id = prefix + "-tab-" + i;
            btn.setAttribute("aria-controls", prefix + "-pane-" + i);
            btn.innerHTML = '<span class="c-num">' + num + '</span><span class="c-name">' + name + '</span>';
            list.appendChild(btn);
            tabs.push(btn);

            pane.classList.add("c-pane");
            pane.id = prefix + "-pane-" + i;
            pane.setAttribute("role", "tabpanel");
            pane.setAttribute("aria-labelledby", btn.id);
            body.appendChild(pane);
        });

        const pretty = t => (t || "").toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase());
        panes.forEach((pane, i) => {
            const nav = document.createElement("div");
            nav.className = "c-nav";
            nav.innerHTML =
                '<button type="button" class="c-btn" data-go="' + (i - 1) + '"' + (i === 0 ? " hidden" : "") + '>← Previous</button>' +
                '<button type="button" class="c-btn" data-go="' + (i + 1) + '"' + (i === panes.length - 1 ? " hidden" : "") + '>Next: ' +
                pretty(names[i + 1]) + ' →</button>';
            pane.appendChild(nav);
        });

        function activate(i, scroll) {
            tabs.forEach((t, k) => {
                const on = k === i;
                t.setAttribute("aria-selected", String(on));
                t.tabIndex = on ? 0 : -1;
                panes[k].hidden = !on;
            });
            count.innerHTML = 'Section<b>' + (i + 1) + '</b>/ ' + panes.length;
            const t = tabs[i];
            list.scrollTo({ left: t.offsetLeft - (list.clientWidth - t.clientWidth) / 2, behavior: "smooth" });
            if (scroll) {
                const y = wrap.getBoundingClientRect().top + window.scrollY - 84;
                if (window.scrollY > y - 10 || scroll === "force") {
                    window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
                }
            }
        }
        tabs.forEach((t, i) => t.addEventListener("click", () => activate(i, true)));
        list.addEventListener("keydown", e => {
            const cur = tabs.findIndex(t => t.getAttribute("aria-selected") === "true");
            let n = null;
            if (e.key === "ArrowRight") n = (cur + 1) % tabs.length;
            if (e.key === "ArrowLeft") n = (cur - 1 + tabs.length) % tabs.length;
            if (n !== null) { e.preventDefault(); activate(n, false); tabs[n].focus(); }
        });
        body.addEventListener("click", e => {
            const b = e.target.closest("[data-go]");
            if (b) activate(Number(b.dataset.go), "force");
        });
        activate(0, false);
    }

    const secC = document.getElementById("selected");
    if (secC) { nestExtras(secC); makeTabs(secC, ".career-compact-section", "c"); }

    const secD = document.getElementById("future");
    if (secD) {
        nestExtras(secD);
        makeTabs(secD, ".future-development, .future-readiness", "d",
                 ["Artificial Intelligence", "Zero Trust Security", "Skills to Strengthen"]);
    }

    /* ---------- SCROLL REVEAL ---------- */
    const revealEls = document.querySelectorAll(".pg > section > *, .pg > .sec:not(.hero) .max > *");
    if ("IntersectionObserver" in window && !reduceMotion) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add("in");
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.06, rootMargin: "0px 0px -40px 0px" });
        revealEls.forEach(el => { el.classList.add("reveal"); io.observe(el); });
    }

    /* ---------- CAREER CARDS: open one at a time ---------- */
    const careerCards = document.querySelectorAll(".career-card");
    careerCards.forEach(card => {
        card.addEventListener("toggle", () => {
            if (!card.open) return;
            careerCards.forEach(o => { if (o !== card) o.open = false; });
            setTimeout(() => {
                const top = card.getBoundingClientRect().top + window.scrollY - 84;
                window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
            }, 60);
        });
    });

    /* ---------- EXPAND / COLLAPSE ALL ---------- */
    document.querySelectorAll(
        ".career-accordion-grid, .future-accordion-grid, .project-compact-grid, .reflection-grid"
    ).forEach(grid => {
        const items = grid.querySelectorAll("details");
        if (items.length < 2) return;
        const wrap = document.createElement("div");
        wrap.className = "toolbar";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "toggle-all";
        btn.textContent = "+ Expand all";
        btn.addEventListener("click", () => {
            const anyClosed = [...items].some(d => !d.open);
            items.forEach(d => { d.open = anyClosed; });
            btn.textContent = anyClosed ? "− Collapse all" : "+ Expand all";
        });
        wrap.appendChild(btn);
        grid.parentNode.insertBefore(wrap, grid);
    });

    /* ---------- TABLES: add labels so they stack nicely on phones ---------- */
    document.querySelectorAll(".competency-table, .development-table").forEach(table => {
        const heads = [...table.querySelectorAll("thead th")].map(th => th.textContent.trim());
        table.querySelectorAll("tbody tr").forEach(tr => {
            if (tr.classList.contains("category-row")) return;
            [...tr.cells].forEach((td, i) => { if (heads[i]) td.setAttribute("data-label", heads[i]); });
        });
    });

    /* ---------- EVIDENCE: sliders + popup viewer ---------- */
    const evSliders = document.querySelectorAll("#evidence .ev-slider");
    evSliders.forEach(slider => {
        const track = slider.querySelector(".ev-track");
        const slides = [...track.querySelectorAll(".ev-slide")];
        const countEl = (slider.closest(".ev-sub") || slider.closest(".ev-group")).querySelector(".ev-count");
        if (countEl) countEl.textContent = slides.length + (slides.length === 1 ? " item" : " items");

        // controls row (counter + arrows)
        const controls = document.createElement("div");
        controls.className = "ev-controls";
        controls.innerHTML = '<span class="ev-hint"></span><div class="ev-arrows">' +
            '<button type="button" class="ev-arrow" data-dir="-1" aria-label="Previous">←</button>' +
            '<button type="button" class="ev-arrow" data-dir="1" aria-label="Next">→</button></div>';
        slider.insertBefore(controls, track);
        const hint = controls.querySelector(".ev-hint");
        const prev = controls.querySelector('[data-dir="-1"]');
        const next = controls.querySelector('[data-dir="1"]');

        function step() {
            const s = slides[0];
            return s ? s.getBoundingClientRect().width + 16 : 300;
        }
        function update() {
            const max = track.scrollWidth - track.clientWidth;
            const scrollable = max > 4;
            slider.classList.toggle("no-scroll", !scrollable);
            prev.disabled = track.scrollLeft <= 4;
            next.disabled = track.scrollLeft >= max - 4;
            const per = Math.max(1, Math.floor(track.clientWidth / step()));
            const first = Math.min(slides.length - 1, Math.round(track.scrollLeft / step()));
            const last = Math.min(slides.length, first + per);
            hint.textContent = scrollable
                ? (first + 1) + (last > first + 1 ? "–" + last : "") + " / " + slides.length + "  ·  swipe or drag"
                : "";
        }
        controls.addEventListener("click", e => {
            const b = e.target.closest(".ev-arrow");
            if (!b) return;
            track.scrollBy({ left: Number(b.dataset.dir) * step() * Math.max(1, Math.floor(track.clientWidth / step()) - 0), behavior: reduceMotion ? "auto" : "smooth" });
        });
        track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
        window.addEventListener("resize", update);

        // mouse drag to scroll
        let down = false, sx = 0, sl = 0;
        track._dragged = false;
        track.addEventListener("pointerdown", e => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            down = true; sx = e.clientX; sl = track.scrollLeft; track._dragged = false;
        });
        window.addEventListener("pointermove", e => {
            if (!down) return;
            const dx = e.clientX - sx;
            if (Math.abs(dx) > 6) { track._dragged = true; track.classList.add("dragging"); }
            if (track._dragged) track.scrollLeft = sl - dx;
        });
        window.addEventListener("pointerup", () => {
            if (!down) return;
            down = false; track.classList.remove("dragging");
            setTimeout(() => { track._dragged = false; }, 0);
        });
        update();
        setTimeout(update, 400);
    });

    // video thumbnails: play a muted preview on hover
    document.querySelectorAll("#evidence .ev-slide").forEach(sl => {
        const v = sl.querySelector(".ev-thumb video");
        if (!v) return;
        sl.addEventListener("mouseenter", () => { v.play().catch(() => {}); });
        sl.addEventListener("mouseleave", () => { v.pause(); v.currentTime = 0.1; });
    });

    // popup viewer
    const modal = document.createElement("div");
    modal.className = "ev-modal";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Evidence viewer");
    modal.innerHTML =
        '<div class="ev-backdrop" data-close></div>' +
        '<div class="ev-dialog">' +
          '<button type="button" class="ev-close" data-close aria-label="Close">×</button>' +
          '<div class="ev-media"></div>' +
          '<div class="ev-info"><div class="ev-chips"></div><h3 class="ev-title"></h3>' +
            '<p class="ev-subline"></p><p class="ev-desc"></p>' +
            '<a class="ev-full" target="_blank" rel="noopener">Open full size ↗</a>' +
            '<ul class="ev-points"></ul>' +
            '<div class="ev-fit"><b>Why it fits me</b><p></p></div><p class="ev-checked"></p></div>' +
          '<div class="ev-foot"><button type="button" class="c-btn" data-step="-1">← Previous</button>' +
            '<span class="ev-pos"></span><button type="button" class="c-btn" data-step="1">Next →</button></div>' +
        '</div>';
    document.body.appendChild(modal);
    const mMedia = modal.querySelector(".ev-media"), mChips = modal.querySelector(".ev-chips"),
          mTitle = modal.querySelector(".ev-title"), mSub = modal.querySelector(".ev-subline"),
          mDesc = modal.querySelector(".ev-desc"), mFull = modal.querySelector(".ev-full"),
          mPoints = modal.querySelector(".ev-points"), mFit = modal.querySelector(".ev-fit"),
          mChecked = modal.querySelector(".ev-checked"),
          mPos = modal.querySelector(".ev-pos"), mPrev = modal.querySelector('[data-step="-1"]'),
          mNext = modal.querySelector('[data-step="1"]');
    let list = [], idx = 0, opener = null;

    function render() {
        const sl = list[idx];
        const img = sl.querySelector(".ev-thumb img");
        const vid = sl.querySelector(".ev-thumb video");
        const ph = sl.querySelector(".ev-ph");
        mMedia.querySelectorAll("video").forEach(v => v.pause());
        mMedia.innerHTML = "";
        if (vid) {
            const v = document.createElement("video");
            v.src = vid.getAttribute("src").split("#")[0];
            if (vid.getAttribute("poster")) v.poster = vid.getAttribute("poster");
            v.controls = true; v.autoplay = true; v.playsInline = true;
            v.setAttribute("playsinline", "");
            mMedia.appendChild(v);
            mFull.hidden = true;
        } else if (img) {
            const big = document.createElement("img");
            big.alt = sl.querySelector("h4").textContent;
            big.onerror = () => {            // file missing: fall back to the placeholder box
                mMedia.innerHTML = "";
                const box = document.createElement("div");
                box.className = "ev-ph";
                box.innerHTML = '<span>Not added yet</span><small>' + img.getAttribute("src") + '</small>';
                mMedia.appendChild(box);
                if (!sl.dataset.link) mFull.hidden = true;
            };
            big.src = img.getAttribute("src");
            mMedia.appendChild(big);
            mFull.href = img.getAttribute("src"); mFull.textContent = "Open full size ↗"; mFull.hidden = false;
        } else {
            const box = document.createElement("div");
            box.className = "ev-ph";
            box.innerHTML = ph ? ph.innerHTML.replace(/\+ Add [^<]*/, "Not added yet") : "Not added yet";
            mMedia.appendChild(box);
            mFull.hidden = true;
        }

        const group = sl.closest(".ev-group").querySelector(".ev-group-head h3").textContent;
        const subEl = sl.closest(".ev-sub");
        const subName = subEl ? subEl.querySelector(".ev-sub-head h4").textContent : "";
        const meta = sl.querySelector(".ev-meta");
        mChips.innerHTML = "";
        [group, subName, meta && meta.textContent].filter(Boolean).forEach(t => {
            const c = document.createElement("span"); c.textContent = t; mChips.appendChild(c);
        });
        mTitle.textContent = sl.querySelector("h4").textContent;
        const p = sl.querySelector(".ev-body p");
        mSub.textContent = p ? p.textContent : ""; mSub.hidden = !p;
        mDesc.textContent = sl.dataset.desc || ""; mDesc.hidden = !sl.dataset.desc;
        const pts = (sl.dataset.points || "").split("|").filter(Boolean);
        mPoints.innerHTML = "";
        pts.forEach(t => { const li = document.createElement("li"); li.textContent = t; mPoints.appendChild(li); });
        mPoints.hidden = !pts.length;
        mFit.hidden = !sl.dataset.fit; mFit.querySelector("p").textContent = sl.dataset.fit || "";
        mChecked.textContent = sl.dataset.checked ? "Checked on " + sl.dataset.checked : ""; mChecked.hidden = !sl.dataset.checked;
        if (sl.dataset.link) {
            mFull.href = sl.dataset.link;
            mFull.textContent = sl.dataset.linklabel || "View original ↗";
            mFull.hidden = false;
        }
        mPos.textContent = (subName || group) + " · " + (idx + 1) + " of " + list.length;
        mPrev.disabled = idx === 0; mNext.disabled = idx === list.length - 1;
    }
    function openModal(slide) {
        list = [...slide.closest(".ev-track").querySelectorAll(".ev-slide")];
        idx = list.indexOf(slide);
        opener = slide.querySelector(".ev-open");
        render();
        modal.hidden = false;
        document.documentElement.style.overflow = "hidden";
        modal.querySelector(".ev-close").focus();
    }
    function closeModal() {
        mMedia.querySelectorAll("video").forEach(v => v.pause());
        mMedia.innerHTML = "";
        modal.hidden = true;
        document.documentElement.style.overflow = "";
        if (opener) opener.focus();
    }
    function go(d) {
        const n = idx + d;
        if (n < 0 || n >= list.length) return;
        idx = n; render();
        list[idx].scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }
    document.querySelectorAll("#evidence .ev-track").forEach(track => {
        track.addEventListener("click", e => {
            if (track._dragged) return;
            const slide = e.target.closest(".ev-slide");
            if (slide) openModal(slide);
        });
    });
    modal.addEventListener("click", e => {
        if (e.target.closest("[data-close]")) return closeModal();
        const b = e.target.closest("[data-step]");
        if (b) go(Number(b.dataset.step));
    });
    document.addEventListener("keydown", e => {
        if (modal.hidden) return;
        if (e.key === "Escape") closeModal();
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
    });

    /* ---------- INTERACTIVE BACKGROUND (particle network) ---------- */
    const canvas = document.getElementById("bg");
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1, nodes = [], rafId = null;
    const mouse = { x: -9999, y: -9999, active: false };
    const LINK = 135, MOUSE_R = 170;

    function size() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(Math.round((W * H) / (W < 700 ? 16000 : 15000)), 110);
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.6 + 0.8,
            z: Math.random() * 0.6 + 0.4          // depth (parallax on scroll)
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        const sy = window.scrollY;

        for (const n of nodes) {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
            if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;

            // parallax position (wraps vertically)
            n.px = n.x;
            n.py = (((n.y - sy * 0.18 * n.z) % H) + H) % H;

            // gentle push away from the cursor
            if (mouse.active) {
                const dx = n.px - mouse.x, dy = n.py - mouse.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < MOUSE_R * MOUSE_R && d2 > 1) {
                    const d = Math.sqrt(d2), f = (1 - d / MOUSE_R) * 1.6;
                    n.x += (dx / d) * f;
                    n.y += (dy / d) * f;
                }
            }
        }

        // links between nodes
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.px - b.px, dy = a.py - b.py;
                const d2 = dx * dx + dy * dy;
                if (d2 < LINK * LINK) {
                    const o = (1 - Math.sqrt(d2) / LINK) * 0.22;
                    ctx.strokeStyle = "rgba(214,52,92," + o.toFixed(3) + ")";
                    ctx.lineWidth = 1;
                    ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py); ctx.stroke();
                }
            }
            // links to cursor
            if (mouse.active) {
                const dx = a.px - mouse.x, dy = a.py - mouse.y;
                const d2 = dx * dx + dy * dy;
                if (d2 < (MOUSE_R * 1.5) * (MOUSE_R * 1.5)) {
                    const o = (1 - Math.sqrt(d2) / (MOUSE_R * 1.5)) * 0.5;
                    ctx.strokeStyle = "rgba(255,120,150," + o.toFixed(3) + ")";
                    ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                }
            }
        }

        // dots
        for (const n of nodes) {
            ctx.fillStyle = "rgba(214,52,92," + (0.35 + n.z * 0.45).toFixed(2) + ")";
            ctx.beginPath(); ctx.arc(n.px, n.py, n.r, 0, Math.PI * 2); ctx.fill();
        }

        rafId = requestAnimationFrame(draw);
    }

    function start() {
        if (rafId) cancelAnimationFrame(rafId);
        size();
        if (reduceMotion) { draw(); cancelAnimationFrame(rafId); rafId = null; return; }
        draw();
    }

    window.addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; }, { passive: true });
    document.addEventListener("pointerleave", () => { mouse.active = false; });
    window.addEventListener("blur", () => { mouse.active = false; });
    // tap = small burst of motion on touch devices
    window.addEventListener("pointerdown", e => {
        nodes.forEach(n => {
            const dx = n.px - e.clientX, dy = n.py - e.clientY, d = Math.hypot(dx, dy);
            if (d < 220 && d > 1) { n.vx += (dx / d) * 1.2; n.vy += (dy / d) * 1.2; }
        });
    }, { passive: true });
    // keep drift speed from exploding after bursts
    setInterval(() => nodes.forEach(n => { n.vx *= 0.94; n.vy *= 0.94;
        if (Math.abs(n.vx) < 0.08) n.vx += (Math.random() - 0.5) * 0.12;
        if (Math.abs(n.vy) < 0.08) n.vy += (Math.random() - 0.5) * 0.12; }), 400);

    let resizeT;
    window.addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(start, 200); });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) { cancelAnimationFrame(rafId); rafId = null; }
        else if (!reduceMotion && !rafId) draw();
    });

    start();
});