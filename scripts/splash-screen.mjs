const escapeHtml = (value) => String(value || "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}[character]));

export function splashMarkup(config = {}) {
  const name = escapeHtml(config.businessNameEn || config.businessName || "Restaurant");
  const image = config.splashImageUrl || config.logoUrl;
  const logo = image
    ? `<img class="qirox-app-splash__logo" src="${escapeHtml(image)}" alt="">`
    : `<span class="qirox-app-splash__name">${name}</span>`;
  const color = /^#[0-9a-f]{6}$/i.test(config.primaryColor || "") ? config.primaryColor : "#24433e";

  return `
    <style>
      .qirox-app-splash { position: fixed; inset: 0; z-index: 99999; display: grid; place-items: center; background: ${color}; opacity: 1; transition: opacity 240ms ease; }
      .qirox-app-splash[aria-hidden="true"] { opacity: 0; pointer-events: none; }
      .qirox-app-splash__logo { width: min(42vw, 180px); height: min(42vw, 180px); object-fit: contain; }
      .qirox-app-splash__name { color: #fff; font: 700 1.5rem/1.2 system-ui, sans-serif; text-align: center; }
      @media (prefers-reduced-motion: reduce) { .qirox-app-splash { transition: none; } }
    </style>
    <div class="qirox-app-splash" id="qirox-app-splash" role="status" aria-live="polite" aria-label="${name}">
      ${logo}
    </div>
    <script>
      (() => {
        const splash = document.getElementById("qirox-app-splash");
        if (!splash) return;
        const hide = () => {
          splash.setAttribute("aria-hidden", "true");
          window.setTimeout(() => splash.remove(), 260);
        };
        document.addEventListener("qirox:app-ready", hide, { once: true });
        window.setTimeout(hide, 8000);
      })();
    </script>`;
}
