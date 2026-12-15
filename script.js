/*
  script.js — renders the page from data.js, then wires up:
  1. the ask-my-resume console
  2. the career line that draws as you scroll
  3. active section highlighting in the nav
  4. gentle scroll-reveal
*/
(function () {
  // Mark that JS is running, so reveal styles only apply when JS can undo them.
  document.documentElement.classList.add("js");

  /* ---------- helpers ---------- */

  // Escape text before it goes into an HTML string.
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (id) => document.getElementById(id);

  // Small inline icons (no icon library needed).
  const icons = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>'
  };
  const small = (svg) => svg.replace("<svg", '<svg width="16" height="16"');

  /* ---------- Left column ---------- */

  $("status").textContent = "Open to applied AI roles · " + profile.location;
  $("name").textContent = profile.name;
  $("role").textContent = profile.role;
  $("pos").textContent = profile.tagline;
  $("socials").innerHTML =
    `<a class="icon-link" href="${esc(profile.github)}" target="_blank" rel="noopener" aria-label="GitHub (opens in a new tab)">${icons.github}</a>` +
    `<a class="icon-link" href="${esc(profile.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn (opens in a new tab)">${icons.linkedin}</a>` +
    `<a class="icon-link" href="mailto:${esc(profile.email)}" aria-label="Email ${esc(profile.email)}">${icons.mail}</a>`;

  /* ---------- About ---------- */

  $("bio").innerHTML = profile.bio.map((p) => `<p>${esc(p)}</p>`).join("");

  $("stats").innerHTML = stats
    .map((s) => `<li><b class="${s.highlight ? "hl" : ""}">${esc(s.value)}</b><span>${esc(s.caption)}</span></li>`)
    .join("");

  $("education").innerHTML = `
    <span class="when">${esc(education.date)}</span>
    <div>
      <h3>${esc(education.school)}</h3>
      <p>${esc(education.degree)} · ${esc(education.detail)}</p>
      ${education.honors ? `<p>${esc(education.honors)}</p>` : ""}
      <p>${esc(education.place)}</p>
    </div>`;

  $("school").innerHTML = `
    <span class="when">${esc(highSchool.date)}</span>
    <div>
      <h3>${esc(highSchool.school)}</h3>
      <p>${esc(highSchool.degree)}</p>
      <p>${esc(highSchool.detail)}</p>
      <p>${esc(highSchool.activities)}</p>
      <p>${esc(highSchool.place)}</p>
    </div>`;

  // Coursework sits folded under the education entry; a visitor taps to expand it.
  const cw = education.coursework || [];
  const total = cw.reduce((n, g) => n + g.items.length, 0);
  $("coursework").innerHTML = cw.length
    ? `<details class="cw"><summary><span>See coursework</span><span class="cw-count">${total} courses</span></summary>` +
      cw
        .map((g) => `<div class="cw-group"><p class="cw-h">${esc(g.group)}</p><ul class="tags">${g.items.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul></div>`)
        .join("") +
      `</details>`
    : "";

  /* ---------- Career as chapters (oldest first) ---------- */

  const words = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  $("timeline").innerHTML = experience
    .slice()
    .reverse()
    .map(
      (job, i) => `
      <li class="chapter${job.now ? " now" : ""} reveal">
        <p class="ch-num">Chapter ${words[i] || i + 1}</p>
        <h3 class="ch-title">${esc(job.chapter || job.role)}</h3>
        <p class="ch-meta">
          <span class="org">${job.now ? esc(job.org) : esc(job.role) + " · " + esc(job.org)}</span>
          ${job.orgNote ? `<span>${esc(job.orgNote)}</span>` : ""}
          ${job.place ? `<span>${esc(job.place)}</span>` : ""}
          <span class="dates">${esc(job.dates)}</span>
        </p>
        <ul class="ch-points">${job.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </li>`
    )
    .join("");

  $("news").innerHTML = press
    .map(
      (p) => `<li><a href="${esc(p.url)}" target="_blank" rel="noopener">
        <span class="news-meta">${esc(p.source)} · ${esc(p.date)}</span>
        <span class="news-title">${esc(p.title)}&nbsp;↗</span>
        <span class="news-note">${esc(p.note)}</span></a></li>`
    )
    .join("");

  $("quote").innerHTML = `“${esc(profile.quote)}”<cite>How I work</cite>`;

  /* ---------- Projects ---------- */

  const badgeClass = { "Live": "live", "In progress": "progress", "Planned": "planned", "Completed": "completed", "Paused": "paused" };
  const badge = (status) => `<span class="badge ${badgeClass[status] || "paused"}">${esc(status)}</span>`;
  const tagList = (items) => `<ul class="tags">${items.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>`;

  // University projects (tagged "Academic") get their own small heading after the main work.
  const isAcademic = (p) => (p.tags || []).includes("Academic");
  const ordered = projects.filter((p) => !isAcademic(p)).concat(projects.filter(isAcademic));
  let shownHeading = false;
  $("projects-list").innerHTML = ordered
    .map((p) => {
      const heading = isAcademic(p) && !shownHeading ? ((shownHeading = true), `<li class="plist-h">From university</li>`) : "";
      return heading + renderProject(p);
    })
    .join("");

  function renderProject(p) {
      // DAVID-style placeholder: title + badge only.
      if (p.muted) {
        return `<li class="proj muted reveal"><div class="p-top"><h3 class="p-title">${esc(p.title)}</h3>${badge(p.status)}<span class="p-soon">Coming soon</span></div></li>`;
      }
      // Links only render when a URL exists.
      const links = [];
      if (p.live) links.push(`<a class="btn sm" href="${esc(p.live)}" target="_blank" rel="noopener">Live demo ${icons.arrow}</a>`);
      if (p.repo) links.push(`<a class="btn sm ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">${small(icons.github)} GitHub</a>`);
      if (p.paper) links.push(`<button type="button" class="btn sm ghost" data-paper="${esc(p.title)}">Read the paper</button>`);
      if (p.live && p.liveNote) links.push(`<p class="p-note">${esc(p.liveNote)}</p>`);

      return `
      <li class="proj ${p.size === "feature" ? "feature" : ""} reveal">
        <div class="p-top">${badge(p.status)}${p.dates ? `<span class="p-dates">${esc(p.dates)}</span>` : ""}</div>
        <h3 class="p-title">${esc(p.title)}</h3>
        ${p.shots ? `<button type="button" class="p-shot" data-shots="${esc(p.title)}" aria-label="View ${p.shots.images.length} screenshots of ${esc(p.title)}">
          <img src="${esc(p.shots.images[0].src)}" width="${p.shots.images[0].width}" height="${p.shots.images[0].height}" alt="${esc(p.shots.images[0].alt)}" loading="lazy">
          <span class="p-shot-tag">${p.shots.images.length} screenshots</span>
        </button>` : ""}
        <p class="p-desc">${esc(p.description)}</p>
        ${p.points ? `<ul class="p-points">${p.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
        ${p.tags ? tagList(p.tags) : ""}
        ${links.length ? `<div class="p-links">${links.join("")}</div>` : ""}
      </li>`;
  }

  /* ---------- Document reader (paper, résumé) ---------- */
  // Shows a document's pages as images in a dialog, so it reads online on any phone without a download.
  const reader = $("reader");
  function openReader(doc) {
    $("reader-kicker").textContent = doc.kicker || "";
    $("reader-title").textContent = doc.title;
    $("reader-abstract").textContent = doc.abstract || "";
    $("reader-abstract").hidden = !doc.abstract;
    const pdf = $("reader-pdf");
    pdf.hidden = !doc.pdf;
    if (doc.pdf) pdf.href = doc.pdf;
    $("reader-pages").innerHTML = doc.images
      ? doc.images
          .map((im) => `<figure class="shot"><img src="${esc(im.src)}" width="${im.width}" height="${im.height}" loading="lazy" draggable="false" alt="${esc(im.alt)}"><figcaption>${esc(im.caption || "")}</figcaption></figure>`)
          .join("")
      : Array.from({ length: doc.pages }, (_, i) => {
          const n = String(i + 1).padStart(2, "0");
          return `<img src="${esc(doc.folder)}page-${n}.webp" width="${doc.width || 1075}" height="${doc.height || 1521}" loading="lazy" draggable="false" alt="Page ${i + 1} of ${doc.pages}">`;
        }).join("");
    reader.showModal();
    reader.querySelector(".reader-body").scrollTop = 0;
  }
  document.addEventListener("click", (e) => {
    const paperBtn = e.target.closest("[data-paper]");
    if (paperBtn) {
      const p = projects.find((x) => x.title === paperBtn.dataset.paper);
      if (p && p.paper) openReader(p.paper);
    }
    if (e.target.closest("[data-resume]") && profile.resume) openReader(profile.resume);
    const shotsBtn = e.target.closest("[data-shots]");
    if (shotsBtn) {
      const p = projects.find((x) => x.title === shotsBtn.dataset.shots);
      if (p && p.shots) openReader(p.shots);
    }
  });
  $("reader-close").addEventListener("click", () => reader.close());
  // A click on the dark backdrop (outside the dialog box) also closes it.
  reader.addEventListener("click", (e) => { if (e.target === reader) reader.close(); });

  /* ---------- Skills + extras ---------- */

  $("skills").innerHTML = skills
    .map((g) => `<div class="skill-group reveal"><h3>${esc(g.group)}</h3>${tagList(g.items)}</div>`)
    .join("");
  $("leadership").innerHTML = leadership
    .map((l) => `<li><strong>${esc(l.org)}</strong>${l.dates ? `<span class="when-sm lead-dates">${esc(l.dates)}</span>` : ""}${esc(l.roles)}</li>`)
    .join("");
  $("certs").innerHTML = certifications
    .map(
      (c) => `<li>
        <strong>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}&nbsp;↗</a>` : esc(c.name)}</strong>
        ${esc(c.issuer)} · <span class="when-sm">${esc(c.date)}</span>
        ${c.repo ? ` · <a class="cert-repo" href="${esc(c.repo)}" target="_blank" rel="noopener">Capstone on GitHub ↗</a>` : ""}
        ${c.courses ? `<details class="courses"><summary>${c.courses.length} courses</summary><p>${c.courses.map(esc).join(" · ")}</p></details>` : ""}
      </li>`
    )
    .join("");

  /* ---------- Contact + footer ---------- */

  $("contact-big").textContent = profile.contactHeadline;
  $("closing").textContent = profile.closing;
  $("mail").textContent = profile.email;
  $("mail").href = "mailto:" + profile.email;
  $("contact-list").innerHTML =
    `<li><a class="btn ghost" href="${esc(profile.linkedin)}" target="_blank" rel="noopener">${small(icons.linkedin)} LinkedIn</a></li>` +
    `<li><a class="btn ghost" href="${esc(profile.github)}" target="_blank" rel="noopener">${small(icons.github)} GitHub</a></li>` +
    (profile.resume ? `<li><button type="button" class="btn ghost" data-resume>Résumé</button></li>` : "") +
    (profile.cricketBlog
      ? `<li><a class="btn ghost" href="${esc(profile.cricketBlog)}" target="_blank" rel="noopener">${small(icons.instagram)} Cricket blog</a></li>`
      : "");
  $("year").textContent = new Date().getFullYear();

  /* ---------- Ask-my-resume console ---------- */
  // Each resolver reads data.js and returns { cols, rows }. Nothing here is hard-coded.
  const resolvers = {
    arenaze: () => ({ cols: ["value", "caption"], rows: stats.filter((s) => s.caption.includes("Arenaze")).map((s) => [s.value, s.caption.split(" · ")[0]]) }),
    worked: () => ({ cols: ["org", "dates"], rows: experience.filter((e) => !e.now).map((e) => [e.org, e.dates]) }),
    live: () => ({ cols: ["title", "status"], rows: projects.filter((p) => p.status === "Live").map((p) => [p.title.split(":")[0], p.status]) }),
    education: () => ({ cols: ["school", "degree"], rows: [[education.school, education.degree]] })
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const chipsEl = $("console-chips");
  let runId = 0; // bumps on every click, so an older animation stops when a new one starts

  chipsEl.innerHTML = consoleQueries
    .map((q, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="false">${esc(q.chip)}</button>`)
    .join("");

  // Type text into an element one character at a time (instant with reduced motion).
  async function typeInto(el, text, speed, id) {
    if (reduceMotion) { el.textContent = text; return true; }
    for (let i = 1; i <= text.length; i++) {
      if (id !== runId) return false;
      el.textContent = text.slice(0, i);
      await wait(speed);
    }
    return true;
  }

  async function runQuery(i) {
    const id = ++runId;
    const q = consoleQueries[i];
    const { cols, rows } = resolvers[q.answer]();

    chipsEl.querySelectorAll(".chip").forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    ["c-q", "c-sql", "c-result", "c-check"].forEach((k) => ($(k).textContent = ""));
    $("c-caret").hidden = false;
    $("c-sql").hidden = false;

    if (!(await typeInto($("c-q"), q.question, 22, id))) return;
    $("c-caret").hidden = true;
    if (!reduceMotion) await wait(250);
    if (!(await typeInto($("c-sql"), q.sql, 9, id))) return;
    if (!reduceMotion) await wait(300);
    if (id !== runId) return;

    $("c-result").innerHTML =
      `<table><thead><tr>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>` +
      `<tbody>${rows.map((r) => `<tr>${r.map((v, j) => `<td${cols[j] === "dates" ? ' class="nw"' : ""}>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    $("c-check").textContent = `✓ ${rows.length} row${rows.length === 1 ? "" : "s"} · every value read from data.js`;
    // One short summary for screen readers, instead of announcing every typed character.
    $("c-live").textContent = q.question + " " + rows.map((r) => r.join(", ")).join("; ");
  }

  chipsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (b) runQuery(Number(b.dataset.i));
  });

  /* ---------- Free-text questions (ask-niladri service) ---------- */
  const askForm = $("console-ask");
  const askInput = $("ask-input");
  const askSend = $("ask-send");
  const api = typeof chatApi === "string" ? chatApi.replace(/\/+$/, "") : "";
  let woke = false;

  // Free hosting sleeps when idle; ping it once the console is on screen so it's awake by the first question.
  function wakeChat() {
    if (!api || woke) return;
    woke = true;
    fetch(api + "/health", { mode: "cors" }).catch(() => {});
  }

  async function askChat(question) {
    const id = ++runId;
    chipsEl.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", "false"));
    ["c-q", "c-sql", "c-check"].forEach((k) => ($(k).textContent = ""));
    $("c-caret").hidden = true;
    $("c-sql").hidden = true; // no SQL for free-text answers
    $("c-q").textContent = question;
    $("c-result").innerHTML = `<p class="c-wait" id="c-wait">Thinking…</p>`;
    askSend.disabled = true;
    // If the server was asleep, say so rather than leave people staring at "Thinking…".
    const slow = setTimeout(() => {
      const w = $("c-wait");
      if (w && id === runId) w.textContent = "Waking up the chat server (free hosting sleeps when idle). This can take up to a minute…";
    }, 4000);

    let data, ok = false;
    try {
      const ctrl = new AbortController();
      const kill = setTimeout(() => ctrl.abort(), 90000);
      const res = await fetch(api + "/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
        signal: ctrl.signal
      });
      clearTimeout(kill);
      data = await res.json().catch(() => ({}));
      ok = res.ok && typeof data.answer === "string";
    } catch (err) {
      data = { message: "The chat couldn't be reached. Please try again in a moment, or email " + profile.email + "." };
    }
    clearTimeout(slow);
    askSend.disabled = false;
    if (id !== runId) return;

    if (!ok) {
      const msg = (data && data.message) || "Something went wrong. Please try again.";
      $("c-result").innerHTML = `<p class="c-err">${esc(msg)}</p>`;
      $("c-live").textContent = msg;
      return;
    }
    const answer = data.answer.replace(/\*\*(.+?)\*\*/g, "$1").replace(/^#+\s*/gm, "").trim();
    $("c-result").innerHTML = `<p class="c-answer" id="c-answer"></p>`;
    $("c-live").textContent = answer;
    if (!(await typeInto($("c-answer"), answer, 4, id))) return;
    const left = Number.isFinite(data.remaining) ? ` · ${data.remaining} question${data.remaining === 1 ? "" : "s"} left this hour` : "";
    $("c-check").textContent = `✓ Answered by Gemini from facts Niladri approved${left}`;
  }

  if (api && askForm) {
    askForm.hidden = false;
    askForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = askInput.value.trim();
      if (!q || askSend.disabled) return;
      askChat(q);
    });
    askInput.addEventListener("focus", wakeChat);
  }

  // Play the first question once, the first time the console is on screen.
  const consoleObserver = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      consoleObserver.disconnect();
      wakeChat();
      setTimeout(() => runId === 0 && runQuery(0), reduceMotion ? 0 : 700);
    }
  }, { threshold: 0.4 });
  consoleObserver.observe($("console-screen"));

  /* ---------- Journey line ---------- */
  // The line beside the experience timeline fills as you scroll, and each dot lights up as the line reaches it.
  const tlWrap = $("tl-wrap");
  const tlFill = $("tl-fill");
  const drawJourney = () => {
    const box = tlWrap.getBoundingClientRect();
    const reach = window.innerHeight * 0.6 - box.top; // how far the "pen" (60% down the screen) is into the timeline
    const p = reduceMotion ? 1 : Math.min(1, Math.max(0, reach / box.height));
    tlFill.style.transform = `scaleY(${p})`;
    tlWrap.querySelectorAll(".chapter").forEach((li) => {
      li.classList.toggle("lit", reduceMotion || li.getBoundingClientRect().top + 16 - box.top <= reach);
    });
  };
  window.addEventListener("scroll", drawJourney, { passive: true });
  window.addEventListener("resize", drawJourney);
  drawJourney();

  /* ---------- Active section in the nav ---------- */
  // Watch a thin band near the top of the viewport; whichever section crosses it is "active".
  const navLinks = document.querySelectorAll("[data-nav]");
  const setActive = (id) =>
    navLinks.forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  const sectionObserver = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: "-30% 0px -65% 0px" }
  );
  ["about", "career", "projects", "contact"].forEach((id) => sectionObserver.observe($(id)));
  // Contact is short and may never reach the band: force it at the page bottom.
  window.addEventListener(
    "scroll",
    () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive("contact");
    },
    { passive: true }
  );

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          revealObserver.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
})();
