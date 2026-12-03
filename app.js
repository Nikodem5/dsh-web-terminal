(() => {
  const COMMANDS = {
    desktop: {
      terminal: "dsh plugin --profile desktop add @nikodem5/dsh-web-terminal",
      editor: "dsh plugin --profile desktop add @nikodem5/dsh-code-editor",
      both: "dsh plugin --profile desktop add @nikodem5/dsh-web-terminal && dsh plugin --profile desktop add @nikodem5/dsh-code-editor"
    },
    web: {
      terminal: "dsh plugin --profile web add @nikodem5/dsh-web-terminal",
      editor: "dsh plugin --profile web add @nikodem5/dsh-code-editor",
      both: "dsh plugin --profile web add @nikodem5/dsh-web-terminal && dsh plugin --profile web add @nikodem5/dsh-code-editor"
    }
  };

  let activeProfile = "desktop";
  let activePkg = "terminal";

  const heroCmdEl = document.getElementById("hero-cmd");
  const profileBtns = document.querySelectorAll(".toggle-btn[data-profile]");
  const pkgBtns = document.querySelectorAll(".pkg-chip[data-pkg]");

  function updateHeroCommand() {
    if (!heroCmdEl) return;
    heroCmdEl.textContent = COMMANDS[activeProfile][activePkg];
  }

  profileBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeProfile = btn.dataset.profile;
      profileBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      updateHeroCommand();
    });
  });

  pkgBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePkg = btn.dataset.pkg;
      pkgBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      updateHeroCommand();
    });
  });

  // Copy buttons
  async function copyText(text, button) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const label = button.querySelector(".copy-label") || button;
      const original = label.textContent;
      button.classList.add("is-copied");
      label.textContent = "COPIED";
      window.setTimeout(() => {
        button.classList.remove("is-copied");
        label.textContent = original;
      }, 1600);
    } catch {
      // Fallback: select the command text if clipboard is blocked
    }
  }

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (target) copyText(target.textContent.trim(), btn);
    });
  });

  // Install method tabs
  const tabBtns = document.querySelectorAll(".tab-btn[role='tab']");
  tabBtns.forEach((tab) => {
    tab.addEventListener("click", () => {
      const panelId = tab.getAttribute("aria-controls");
      tabBtns.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
        const p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      const activePanel = document.getElementById(panelId);
      if (activePanel) activePanel.hidden = false;
    });
  });

  // Full-resolution plate lightbox
  const dialog = document.getElementById("plate-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  if (dialog && lightboxImg && lightboxCaption) {
    document.querySelectorAll(".plate-zoom[data-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lightboxImg.src = btn.dataset.lightbox;
        lightboxImg.alt = btn.querySelector("img")?.alt || "";
        lightboxCaption.textContent = btn.dataset.caption || "";
        dialog.showModal();
      });
    });

    lightboxClose?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
})();
