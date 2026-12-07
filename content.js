const apply = (on) => document.documentElement.classList.toggle("ytf-on", on);
chrome.storage.sync.get({ focus: true }, (s) => apply(s.focus));
chrome.storage.onChanged.addListener((c) => c.focus && apply(c.focus.newValue));
