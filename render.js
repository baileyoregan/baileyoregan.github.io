// Fills the page with the text from content.js. You shouldn't need to edit this.
(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const pad = (i) => String(i + 1).padStart(2, "0");

  document.title = SITE.name;
  $("brand").textContent = SITE.name;
  $("hero-label").textContent = SITE.heroLabel;
  typeName($("name"), SITE.name);
  $("tagline").textContent = SITE.tagline;
  $("location").textContent = SITE.location;
  $("photo").src = SITE.photo;
  $("photo").alt = "Portrait of " + SITE.name;

  SITE.about.forEach((p) => $("about-text").append(el("p", null, p)));
  SITE.tags.forEach((t) => $("tags").append(el("li", null, t)));

  SITE.highlights.forEach((h) => {
    const s = el("div", "stat");
    s.append(el("strong", null, h.value), el("span", null, h.label));
    $("stats").append(s);
  });

  SITE.work.forEach((project, i) => {
    // Each project is a dropdown: click the heading to show its pieces.
    const block = el("details", "project");
    const head = el("summary", "project-head");
    const text = el("div", "project-title");
    text.append(
      el("p", "org", project.org),
      el("h3", null, project.title),
      el("p", "small-caps", project.role + " · " + project.when)
    );
    const toggle = el("span", "toggle");
    toggle.setAttribute("aria-hidden", "true");
    head.append(el("span", "num", pad(i)), text, toggle);
    const body = el("div", "project-body");
    body.append(el("p", "intro", project.intro));
    const pieces = el("ol", "pieces");
    project.pieces.forEach((piece, j) => {
      const card = el("li", "piece" + (piece.image ? " has-image" : ""));
      if (piece.image) {
        const fig = el("figure", "piece-image");
        const img = el("img");
        img.src = piece.image;
        img.alt = piece.title;
        img.loading = "lazy";
        fig.append(img);
        card.append(fig);
      }
      card.append(el("span", "piece-num", pad(j)), el("h4", null, piece.title), el("p", null, piece.text));
      if (piece.link) {
        const a = el("a", "piece-link small-caps", "View it →");
        a.href = piece.link;
        a.target = "_blank";
        a.rel = "noopener";
        card.append(a);
      }
      pieces.append(card);
    });
    body.append(pieces);
    block.append(head, body);
    $("work-list").append(block);
  });

  // School projects: a dropdown per project that walks through each step.
  SITE.projects.forEach((project, i) => {
    const block = el("details", "project case");
    const head = el("summary", "project-head");
    const text = el("div", "project-title");
    text.append(
      el("p", "org", project.context),
      el("h3", null, project.title),
      el("p", "case-tagline", project.tagline)
    );
    const toggle = el("span", "toggle");
    toggle.setAttribute("aria-hidden", "true");
    head.append(el("span", "num", pad(i)), text, toggle);

    const body = el("div", "project-body");
    const intro = el("div", "case-intro");
    if (project.cover) {
      const fig = el("figure", "case-image case-cover");
      const img = el("img");
      img.src = project.cover;
      img.alt = project.title + " logo";
      fig.append(img);
      intro.append(fig);
    }
    const introText = el("div", "case-intro-text");
    introText.append(el("p", "intro", project.summary));
    if (project.made && project.made.length) {
      const made = el("ul", "tags made");
      project.made.forEach((m) => made.append(el("li", null, m)));
      introText.append(el("p", "step-label", "What I made"), made);
    }
    intro.append(introText);
    body.append(intro);
    if (project.quote) body.append(el("blockquote", "case-quote", "“" + project.quote + "”"));

    const steps = el("ol", "steps");
    project.steps.forEach((step, j) => {
      const li = el("li", "step");
      // Each step is a bubble on a line that connects them all.
      const bubble = el("span", "bubble", pad(j));
      bubble.setAttribute("aria-hidden", "true");
      const content = el("div", "step-body");
      content.append(el("p", "step-label", step.label), el("h4", null, step.title), el("p", null, step.text));
      if (step.stats && step.stats.length) {
        const stats = el("div", "step-stats");
        step.stats.forEach((s) => {
          const d = el("div");
          d.append(el("strong", null, s.value), el("span", null, s.label));
          stats.append(d);
        });
        content.append(stats);
      }
      if (step.image) {
        const fig = el("figure", "case-image");
        const img = el("img");
        img.src = step.image;
        img.alt = step.title;
        img.loading = "lazy";
        fig.append(img);
        content.append(fig);
      }
      li.append(bubble, content);
      steps.append(li);
    });
    body.append(steps);

    // A row of page thumbnails; each opens the full page in a new tab.
    if (project.gallery && project.gallery.length) {
      const gallery = el("div", "gallery");
      if (project.galleryTitle) gallery.append(el("p", "step-label", project.galleryTitle));
      const row = el("div", "gallery-row");
      project.gallery.forEach((src, k) => {
        const a = el("a", "gallery-page");
        a.href = src;
        a.target = "_blank";
        a.rel = "noopener";
        const img = el("img");
        img.src = src;
        img.alt = project.title + " page " + (k + 1);
        img.loading = "lazy";
        a.append(img);
        row.append(a);
      });
      gallery.append(row);
      body.append(gallery);
    }

    block.append(head, body);
    $("project-list").append(block);
  });

  SITE.elsewhere.forEach((l, i) => {
    const col = el("article", "col");
    col.append(
      el("span", "num", pad(i)),
      el("h3", null, l.role),
      el("p", "org", l.org),
      el("p", "small-caps", l.when),
      el("p", null, l.summary)
    );
    $("elsewhere-list").append(col);
  });

  $("skills").textContent = SITE.skills.join("  /  ");
  $("interests").textContent = SITE.interests.join("  /  ");

  $("contact-blurb").textContent = SITE.contact.blurb;
  $("email-link").textContent = "Email";
  $("email-link").href = "mailto:" + SITE.contact.email;
  $("linkedin-link").href = SITE.contact.linkedin;
  $("footer").textContent = SITE.footer;

  // Types the name out letter by letter, then a wave rolls up the "beach",
  // washes the letters away, and pulls back out. Then it starts over.
  // Every letter is always on the page (just hidden), so nothing shifts around.
  function typeName(h1, text) {
    h1.setAttribute("aria-label", text);
    const letters = [...text].map((ch) => {
      const s = el("span", "letter", ch);
      s.setAttribute("aria-hidden", "true");
      h1.append(s);
      return s;
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hero = h1.closest(".hero");
    const wash = el("div", "wash");
    wash.setAttribute("aria-hidden", "true");
    wash.append(el("div", "crest"), el("div", "crest crest-2"));
    hero.append(wash);

    const TYPE = 140, HOLD = 800, REST = 900;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const render = (shown) => {
      letters.forEach((s, i) => {
        s.classList.toggle("off", i >= shown);
        s.classList.toggle("cursor", i === shown - 1);
      });
      h1.classList.toggle("empty", shown === 0);
    };

    const washAway = async () => {
      letters.forEach((s) => s.classList.remove("cursor"));
      // The water is a big sheet pinned to the top of the hero and flipped
      // so its foamy edge faces down. "reach" is how far down that edge is.
      const heroBox = hero.getBoundingClientRect();
      const nameBox = h1.getBoundingClientRect();
      const along = (x, y) => y - heroBox.top;
      const size = Math.ceil(Math.hypot(heroBox.width, heroBox.height) * 2);
      wash.style.width = wash.style.height = size + "px";
      const at = (reach) => `rotate(180deg) translate(-50%, ${-reach}px)`;
      const start = -60;
      const peak = along(nameBox.right, nameBox.bottom) + 40;
      const IN = 1900;

      const rollIn = wash.animate([{ transform: at(start) }, { transform: at(peak) }],
        { duration: IN, easing: "cubic-bezier(.33,.67,.67,1)", fill: "forwards" });
      // Each letter goes when the water reaches it.
      letters.forEach((s) => {
        const b = s.getBoundingClientRect();
        const p = (along(b.left + b.width / 2, b.top + b.height * 0.6) - start) / (peak - start);
        const t = 1 - Math.sqrt(Math.max(0, 1 - Math.min(1, p))); // undo the ease-out
        s.style.setProperty("--dx", (Math.random() * 26 + 4).toFixed(1) + "px");
        s.style.transitionDelay = Math.round(t * IN + Math.random() * 300) + "ms";
        s.classList.add("washed");
      });
      await rollIn.finished;
      await sleep(250);
      const rollOut = wash.animate([{ transform: at(peak) }, { transform: at(start) }],
        { duration: 2100, easing: "cubic-bezier(.5,0,.75,.4)", fill: "forwards" });
      await rollOut.finished;

      // Quietly reset the letters to hidden so they can be typed again.
      letters.forEach((s) => {
        s.classList.add("notrans", "off");
        s.classList.remove("washed");
        s.style.transitionDelay = "";
      });
      void h1.offsetWidth;
      letters.forEach((s) => s.classList.remove("notrans"));
    };

    (async () => {
      render(0);
      await sleep(400);
      for (;;) {
        for (let n = 1; n <= letters.length; n++) { render(n); await sleep(TYPE); }
        await sleep(HOLD);
        await washAway();
        render(0);
        await sleep(REST);
      }
    })();
  }
})();
