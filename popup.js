const t = document.getElementById("t"), s = document.getElementById("s");
const show = (on) => { t.checked = on; s.textContent = on ? "Recommendations hidden" : "Recommendations visible"; };
chrome.storage.sync.get({ focus: true }, (r) => show(r.focus));
t.addEventListener("change", () => { chrome.storage.sync.set({ focus: t.checked }); show(t.checked); });
