// Loads editable content (managed in the /admin dashboard) from content/.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const ROOT = path.resolve("content");
const read = (f, fb = {}) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (e) { if (fb === undefined) throw e; console.warn("content: using fallback for", f, e.message); return fb; } };
const escH = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

marked.setOptions({ gfm: true, breaks: false });
export const md = (s) => marked.parse(String(s ?? ""));
export const mdInline = (s) => escH(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

export const SETTINGS = read("settings.json", undefined);
export const GALLERY = read("gallery.json", { items: [] });
export const VIDEOS = read("videos.json", { items: [] });
export const TEAM = read("team.json", { members: [] });
export const P = Object.fromEntries(["home", "midterm", "sell", "investors", "projects", "videos", "blog", "about", "contact"].map((k) => [k, read(`pages/${k}.json`, {})]));

const words = (s) => String(s || "").split(/\s+/).filter(Boolean).length;
export const POSTS = fs.readdirSync(path.join(ROOT, "blog")).filter((f) => f.endsWith(".json")).map((f) => {
  const p = read(`blog/${f}`, {});
  const slug = f.replace(/\.json$/, "");
  const date = String(p.date || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
  return { ...p, slug, date, short: p.title, category: p.category || "Selling", alt: p.alt || p.title, image: p.image || "/img/hero-home.webp", minutes: Number(p.minutes) || Math.max(2, Math.round(words(p.body) / 220)), body: md(p.body) };
}).filter((p) => p.title && !p.draft).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
