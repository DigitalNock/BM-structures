/**
 * Sends a form to the mail script:
 *   Hostinger / PHP hosting → /api/contact.php (public/api/contact.php)
 *   Vercel                  → /api/contact     (api/contact.js)
 *   const res = await sendEnquiry(formElement, { type, source: "Contact page" });
 *   res → { ok: true } or { ok: false, error: "message" }
 * In the single-file demo preview there is no server, so it just pretends to succeed.
 */
// change to "/api/contact" if the site is hosted on Vercel again
const MAIL_ENDPOINT = "/api/contact.php";

export async function sendEnquiry(form, extra = {}) {
  const data = { ...Object.fromEntries(new FormData(form).entries()), ...extra, page: window.location.pathname };
  if (window.__BM_PREVIEW) {
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true };
  }
  try {
    const r = await fetch(MAIL_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await r.json().catch(() => ({}));
    return r.ok && json.ok ? { ok: true } : { ok: false, error: json.error || "Could not send. Please try again." };
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}

/* Hidden spam-trap field: add <SpamTrap /> inside every form. */
export const SPAM_TRAP_PROPS = {
  type: "text",
  name: "website",
  tabIndex: -1,
  autoComplete: "off",
  "aria-hidden": true,
  className: "absolute -left-[9999px] h-0 w-0 opacity-0",
};
