const languageStorageKey = "godotprobe.language";
const languageTags = {ja: "ja", en: "en", zh: "zh-CN"};
// zh-cn.js carries the Chinese table; when it is unavailable the UI stays bilingual.
const zhCopy = typeof zhCNText === "object" && zhCNText ? zhCNText : {};
const zhRules = typeof zhCNPatterns !== "undefined" && Array.isArray(zhCNPatterns) ? zhCNPatterns : [];

let uiLanguage = "ja";
try {
  const stored = localStorage.getItem(languageStorageKey);
  if (stored in languageTags) uiLanguage = stored;
} catch {}

// Chinese copy is keyed by the English variant, so an entry missing from the table
// (or from the value patterns) falls back to English instead of a blank label.
function translateZh(english) {
  const text = String(english ?? "");
  if (!text) return text;
  if (Object.prototype.hasOwnProperty.call(zhCopy, text)) return zhCopy[text];
  for (const [pattern, replacement] of zhRules) {
    if (pattern.test(text)) return text.replace(pattern, replacement);
  }
  return text;
}

class UIMessage {
  constructor(ja, en, zh) {
    this.ja = ja;
    this.en = en;
    this.zh = zh ?? translateZh(en);
  }
  toString() {
    return this[uiLanguage];
  }
}

const msg = (ja, en, zh) => new UIMessage(ja, en, zh);
const joinUI = (parts, separator = "") => msg(
  parts.map(part => part instanceof UIMessage ? part.ja : part).join(separator),
  parts.map(part => part instanceof UIMessage ? part.en : part).join(separator),
  parts.map(part => part instanceof UIMessage ? part.zh : part).join(separator)
);
const uiBindings = new WeakMap();

function uiError(message) {
  return Object.assign(new Error(String(message)), {uiMessage: message});
}

const errorCopy = error => error.uiMessage ?? error.message;

function renderUIField(element, field, message) {
  const value = String(message);
  if (field === "textContent" || field === "title") {
    if (element[field] !== value) element[field] = value;
  } else if (element.getAttribute(field) !== value) {
    element.setAttribute(field, value);
  }
}

// Bind only app-authored messages. Ordinary game values and diagnostics stay literal.
function setUIField(element, field, value) {
  let fields = uiBindings.get(element);
  if (value instanceof UIMessage) {
    if (!fields) uiBindings.set(element, fields = new Map());
    fields.set(field, value);
  } else {
    fields?.delete(field);
  }
  renderUIField(element, field, value);
}

const languageSwitch = document.getElementById("languageSwitch");
const languageZh = document.getElementById("languageZh");
const languageSwitchCopy = {
  en: msg("英語に切り替える", "Switch to English", "切换到英文"),
  ja: msg("日本語に切り替える", "Switch to Japanese", "切换到日文")
};
const backToPreviousCopy = msg("元の言語に戻す", "Back to the previous language", "切回之前的语言");
const switchToChineseCopy = msg("中国語に切り替える", "Switch to Chinese", "切换到中文");
let languageBeforeZh = "ja";

function renderLanguageSwitch() {
  const target = uiLanguage === "en" ? "ja" : "en";
  setUIField(languageSwitch, "textContent", target === "ja" ? "日本語" : "English");
  setUIField(languageSwitch, "title", languageSwitchCopy[target]);
  setUIField(languageSwitch, "aria-label", languageSwitchCopy[target]);
  if (!languageZh) return;
  const zhLabel = uiLanguage === "zh" ? backToPreviousCopy : switchToChineseCopy;
  setUIField(languageZh, "textContent", "中文");
  setUIField(languageZh, "title", zhLabel);
  setUIField(languageZh, "aria-label", zhLabel);
  languageZh.setAttribute("aria-pressed", String(uiLanguage === "zh"));
}

function setUILanguage(language) {
  uiLanguage = language;
  document.documentElement.lang = languageTags[language] ?? language;
  for (const element of document.querySelectorAll("*")) {
    const fields = uiBindings.get(element);
    if (fields) for (const [field, message] of fields) renderUIField(element, field, message);
  }
  try {
    localStorage.setItem(languageStorageKey, language);
  } catch {}
  renderLanguageSwitch();
}

for (const [attribute, field] of [
  ["data-en", "textContent"], ["data-en-title", "title"],
  ["data-en-placeholder", "placeholder"], ["data-en-aria-label", "aria-label"]
]) {
  for (const element of document.querySelectorAll("[" + attribute + "]")) {
    const japanese = field === "textContent" ? element.textContent : element.getAttribute(field);
    setUIField(element, field, msg(japanese, element.getAttribute(attribute)));
  }
}

languageSwitch.onclick = () => setUILanguage(uiLanguage === "en" ? "ja" : "en");
if (languageZh) languageZh.onclick = () => {
  if (uiLanguage === "zh") setUILanguage(languageBeforeZh);
  else {
    languageBeforeZh = uiLanguage;
    setUILanguage("zh");
  }
};
renderLanguageSwitch();
document.documentElement.lang = languageTags[uiLanguage];
