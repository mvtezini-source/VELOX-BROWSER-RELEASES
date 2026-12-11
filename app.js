(function () {
  // 1. Theme toggle with localStorage persistence
  const html = document.documentElement;
  const savedTheme = localStorage.getItem("velox_web_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("velox_web_theme", next);
    });
  }

  // 2. Smart OS Detection for Hero Primary CTA
  const ua = navigator.userAgent || "";
  const primaryBtn = document.getElementById("primaryDownloadBtn");
  const primaryLabel = document.getElementById("primaryDownloadLabel");
  const osHint = document.getElementById("detectedOsHint");

  if (/Android/i.test(ua)) {
    primaryBtn.setAttribute("href", "https://github.com/mvtezini-source/VELOX-BROWSER-RELEASES/releases/download/v1.7.4/VeloxBrowser-1.7.4-android.apk");
    primaryLabel.textContent = "Baixar APK para Android";
    osHint.textContent = "Android 7.0+ (arm64 + arm32) â€¢ 17,87 MB â€¢ APK assinado v2/v3 (v1.7.4)";
  } else if (/iPhone|iPad|iPod/i.test(ua)) {
    primaryBtn.removeAttribute("download");
    primaryBtn.setAttribute("href", "#downloads");
    primaryLabel.textContent = "Ver Build para iOS (iPhone / iPad)";
    osHint.textContent = "iOS 14.2+ • Projeto .NET 8 MAUI + Apple WebKit (WKWebView) + CI macOS";
  }

  // 3. Benchmark Tabs
  const benchTabs = document.querySelectorAll(".bench-tab");
  benchTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      benchTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.getAttribute("data-chart");
      document.getElementById("chartSuspension").classList.toggle("active", target === "suspension");
      document.getElementById("chartStartup").classList.toggle("active", target === "startup");
    });
  });

  // 4. Interactive Memory Mode Selector
  const modes = {
    balanced: {
      freeze: "5 minutos",
      discard: "20 minutos",
      desc: "Equilíbrio ideal entre retomada instantânea e redução progressiva de RAM em longas sessões."
    },
    eco: {
      freeze: "2 minutos",
      discard: "8 minutos",
      desc: "Suspende abas inativas mais rápido para notebooks ou computadores com 4 GB a 8 GB de RAM."
    },
    max: {
      freeze: "1 minuto",
      discard: "3 minutos",
      desc: "Reduz memória em segundo plano imediatamente e libera até 81,6% da RAM com dezenas de abas abertas."
    }
  };

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const m = modes[btn.getAttribute("data-mode")];
      if (!m) return;
      document.getElementById("modeFreeze").textContent = m.freeze;
      document.getElementById("modeDiscard").textContent = m.discard;
      document.getElementById("modeDesc").textContent = m.desc;
    });
  });

  // 5. Copy SHA-256 with Toast Feedback
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelectorAll(".copy-sha-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const sha = btn.getAttribute("data-sha");
      try {
        await navigator.clipboard.writeText(sha);
        showToast("SHA-256 copiado para a área de transferência!");
      } catch {
        showToast("SHA-256: " + sha.slice(0, 20) + "...");
      }
    });
  });

  // 6. Modals (Verify SHA-256 & iOS Build Guide)
  function toggleModal(id, open) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle("open", open);
    el.setAttribute("aria-hidden", open ? "false" : "true");
  }

  document.getElementById("openVerifyModalBtn")?.addEventListener("click", () => toggleModal("verifyModal", true));
  document.getElementById("openIosGuideBtn")?.addEventListener("click", () => toggleModal("iosModal", true));

  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => toggleModal(el.getAttribute("data-close"), false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleModal("verifyModal", false);
      toggleModal("iosModal", false);
    }
  });
})();
