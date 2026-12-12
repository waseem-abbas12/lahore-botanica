// Dependency-free HTML -> Markdown for Accept: text/markdown (handles our own static pages only).
const SKIP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'nav', 'footer', 'aside', 'form', 'button', 'select', 'iframe', 'dialog']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const BLOCK = new Set(['p', 'div', 'section', 'article', 'main', 'header', 'ul', 'ol', 'table', 'blockquote', 'figure', 'figcaption', 'details', 'summary', 'dl', 'dt', 'dd']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', rarr: '→', larr: '←', copy: '©', middot: '·', times: '×', bull: '•', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”' };

const decode = s => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
  if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? m;
  const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
  return n <= 0x10ffff ? String.fromCodePoint(n) : m;
});
const attr = (attrs, name) => {
  const m = attrs.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m ? decode(m[1] ?? m[2]) : '';
};
const isHidden = attrs => {
  if (attr(attrs, 'aria-hidden') === 'true' || /(^|\s)hidden(\s|=|$)/.test(attrs.replace(/"[^"]*"|'[^']*'/g, '""'))) return true;
  const cls = attr(attrs, 'class').split(/\s+/);
  return cls.includes('hidden') && !cls.some(c => /^(sm|md|lg|xl):(block|flex|grid|inline)/.test(c));
};

function htmlToMarkdown(html, pageUrl) {
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
  const body = (html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i) || html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];
  const src = body.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  const link = href => { try { return new URL(href, pageUrl).href; } catch { return href; } };

  let out = '';
  let skip = null; // { tag, depth }
  const anchors = [];
  const lists = [];
  let cells = 0;
  let rows = 0;
  const tokens = src.match(/<\/?[a-zA-Z][^\s/>]*(?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+|</g) || [];

  for (const tok of tokens) {
    const tag = tok.match(/^<(\/?)([a-zA-Z][^\s/>]*)([\s\S]*?)\/?>$/);
    if (!tag) {
      if (!skip) out += decode(tok.replace(/\s+/g, ' '));
      continue;
    }
    const close = tag[1] === '/';
    const name = tag[2].toLowerCase();
    const attrs = tag[3];
    if (skip) {
      if (name === skip.tag) {
        skip.depth += close ? -1 : 1;
        if (!skip.depth) skip = null;
      }
      continue;
    }
    if (!close && (SKIP.has(name) || isHidden(attrs))) {
      if (!VOID.has(name)) skip = { tag: name, depth: 1 };
      continue;
    }
    const h = name.match(/^h([1-6])$/);
    if (h) out += close ? '\n\n' : `\n\n${'#'.repeat(+h[1])} `;
    else if (name === 'a') {
      if (!close) anchors.push({ start: out.length, href: attr(attrs, 'href') });
      else if (anchors.length) {
        const a = anchors.pop();
        const text = out.slice(a.start).replace(/[#*]+ /g, '').replace(/\s+/g, ' ').trim();
        out = out.slice(0, a.start);
        if (text) out += !a.href || /^(#|javascript:)/i.test(a.href) ? ` ${text} ` : ` [${text}](${link(a.href)}) `;
      }
    } else if (name === 'img') {
      const alt = attr(attrs, 'alt');
      if (alt && attr(attrs, 'src')) out += ` ![${alt}](${link(attr(attrs, 'src'))}) `;
    } else if (name === 'ul' || name === 'ol') {
      if (close) lists.pop(); else lists.push({ ordered: name === 'ol', n: 0 });
      out += '\n';
    } else if (name === 'li') {
      if (!close) {
        const l = lists[lists.length - 1];
        out += `\n${l && l.ordered ? `${++l.n}.` : '-'} `;
      }
    } else if (name === 'tr') {
      if (!close) { cells = 0; out += '\n|'; }
      else if (++rows === 1) out += `\n|${' --- |'.repeat(cells)}`;
    } else if (name === 'td' || name === 'th') {
      if (close) out += ' |'; else { cells++; out += ' '; }
    } else if (name === 'table') { rows = 0; out += '\n\n'; }
    else if (name === 'strong' || name === 'b') out += '**';
    else if (name === 'br') out += '\n';
    else if (name === 'span') out += ' ';
    else if (BLOCK.has(name)) out += '\n\n';
  }

  out = out
    .replace(/\*\*\s*\*\*/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/ ([,.;:?])/g, '$1')
    .replace(/^(-|\d+\.)\n+/gm, '$1 ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (!/^# /m.test(out) && title) out = `# ${title}\n\n${out}`;
  return `${out}\n\nSource: ${pageUrl}\n`;
}

module.exports = { htmlToMarkdown };
