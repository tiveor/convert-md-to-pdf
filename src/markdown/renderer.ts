import MarkdownIt from "markdown-it";
import hljs from "highlight.js";
import anchor from "markdown-it-anchor";
import tocDoneRight from "markdown-it-toc-done-right";
import katex from "@vscode/markdown-it-katex";

const escapeHtml = MarkdownIt().utils.escapeHtml;

const PAGE_BREAK = /<!--\s*page-?break\s*-->/gi;

export function stripFrontmatter(markdown: string): string {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
}

/** GitHub-style heading slug, so `[link](#some-heading)` resolves like it does on GitHub */
export function slugify(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

function highlight(str: string, lang: string): string {
  // Diagram sources are escaped so inline HTML labels (<br/>, <b>) reach the renderer intact
  if (lang === "mermaid") {
    return `<pre class="mermaid">${escapeHtml(str)}</pre>`;
  }
  if (lang === "excalidraw") {
    return `<pre class="excalidraw">${escapeHtml(str)}</pre>`;
  }
  if (lang && hljs.getLanguage(lang)) {
    try {
      return `<pre class="hljs"><code>${hljs.highlight(str, { language: lang }).value}</code></pre>`;
    } catch {
      // fall through
    }
  }
  return `<pre class="hljs"><code>${escapeHtml(str)}</code></pre>`;
}

const TASK_MARKER = /^\[([ xX])\]\s+/;

/** GitHub task lists: `- [x] done` and `- [ ] todo` become disabled checkboxes */
function taskLists(md: MarkdownIt): void {
  md.core.ruler.after("inline", "task-lists", (state) => {
    const tokens = state.tokens;
    for (let i = 2; i < tokens.length; i++) {
      const inline = tokens[i];
      if (inline.type !== "inline" || tokens[i - 1].type !== "paragraph_open" || tokens[i - 2].type !== "list_item_open") {
        continue;
      }
      const first = inline.children?.[0];
      const marker = first?.type === "text" ? TASK_MARKER.exec(first.content) : null;
      if (!first || !marker) {
        continue;
      }
      first.content = first.content.slice(marker[0].length);
      const checkbox = new state.Token("html_inline", "", 0);
      checkbox.content = `<input type="checkbox"${marker[1] === " " ? "" : " checked"} disabled> `;
      inline.children!.unshift(checkbox);
      tokens[i - 2].attrJoin("class", "task-list-item");

      // Mark the enclosing list so its bullets can be hidden
      for (let j = i - 3, depth = 0; j >= 0; j--) {
        const t = tokens[j];
        if (t.type === "bullet_list_close" || t.type === "ordered_list_close") depth++;
        if (t.type === "bullet_list_open" || t.type === "ordered_list_open") {
          if (depth === 0) {
            if (!t.attrGet("class")?.includes("contains-task-list")) t.attrJoin("class", "contains-task-list");
            break;
          }
          depth--;
        }
      }
    }
  });
}

const md: MarkdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight,
})
  .use(katex, { enableFencedBlocks: true, throwOnError: false })
  .use(taskLists)
  .use(anchor, { slugify, tabIndex: false })
  .use(tocDoneRight, { slugify, level: [1, 2, 3], listType: "ul" });

/** Render Markdown to HTML with math, task lists, heading anchors, [[toc]] and <!-- pagebreak --> support */
export function renderMarkdown(markdown: string): string {
  return md
    .render(stripFrontmatter(markdown))
    .replace(PAGE_BREAK, '<div class="page-break"></div>');
}

export function hasMath(html: string): boolean {
  return html.includes('class="katex');
}
