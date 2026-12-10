/* Readiness Hub read-aloud: turns a page's HTML into the exact paragraphs that get spoken.
 * The SAME function runs in the recording script (tools/narrate-hub.cjs) and in the browser,
 * so the page can hash its own current text and only show the player when the audio matches it.
 * Pages opt in with <!--read:start--> ... <!--read:end-->; <!--read:skip--> ... <!--read:/skip--> drops a part.
 * Plain string work only (no DOM), so Node and every browser produce identical output. */
(function (root) {
  var ENT = { amp: '&', nbsp: ' ', quot: '"', apos: "'", lt: '<', gt: '>', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', middot: ', ', rarr: '', larr: '', times: 'x', deg: ' degrees', bull: '', shy: '', copy: '' };
  function decode(s) {
    return s.replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCharCode(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (_, d) { return String.fromCharCode(+d); })
      .replace(/&([a-z]+);/gi, function (m, n) { return Object.prototype.hasOwnProperty.call(ENT, n.toLowerCase()) ? ENT[n.toLowerCase()] : ' '; });
  }
  function drop(s, re) { var prev; do { prev = s; s = s.replace(re, ' '); } while (s !== prev); return s; }
  function extract(html) {
    var a = html.indexOf('<!--read:start-->'), b = html.indexOf('<!--read:end-->');
    if (a < 0 || b < 0 || b < a) return [];
    var s = html.slice(a, b);
    s = s.replace(/<!--read:skip-->[\s\S]*?<!--read:\/skip-->/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
    ['script', 'style', 'svg', 'form', 'button', 'select', 'textarea', 'nav', 'aside', 'noscript', 'figure', 'audio'].forEach(function (t) {
      s = s.replace(new RegExp('<' + t + '\\b[\\s\\S]*?</' + t + '>', 'gi'), ' ');
    });
    s = drop(s, /<div class="tags">[^<]*(?:<span[^>]*>[^<]*<\/span>[^<]*)*<\/div>/gi);
    s = s.replace(/<(div|span|p)[^>]*class="(?:crumb|eyebrow|kicker)[^"]*"[^>]*>[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<a[^>]*class="[^"]*\b(?:btn|wpbtn|lbtn|pn)\b[^"]*"[^>]*>[\s\S]*?<\/a>/gi, ' ')
      .replace(/<\/dt>\s*<dd[^>]*>/gi, ': ')
      .replace(/([^.!?:\s])\s*<\/(?:b|strong)>\s*(?=[A-Z])/g, '$1. ');
    s = s.replace(/<span class="(?:g|tag)\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi, ' ')
      .replace(/<a href="#ref-[^"]*"[^>]*>[\s\S]*?<\/a>/gi, ' ')
      .replace(/<sup\b[\s\S]*?<\/sup>/gi, ' ')
      .replace(/<p class="small"[\s\S]*?<\/p>/gi, ' ')
      .replace(/<span class="id">([^<]*)<\/span>/gi, '\n\n$1. ')
      .replace(/<\/t[hd]>/gi, '. ')
      .replace(/<\/?(?:h[1-6]|p|li|div|section|header|main|article|tr|table|thead|tbody|ul|ol|dl|dt|dd|details|summary|blockquote|br)\b[^>]*>/gi, '\n\n')
      .replace(/<[^>]+>/g, ' ');
    s = decode(s)
      .replace(/[←-⇿✀-➿⬀-⯿☀-⛿️‍]/g, ' ')
      .replace(/[\ud800-\udfff]/g, ' ')
      .replace(/\[\d+(?:\s*[,–-]\s*\d+)*\]/g, ' ')
      .replace(/[›»«‹]/g, ' ').replace(/\s*·\s*/g, ', ')
      .replace(/https?:\/\/(?:www\.)?([^\/\s]+)\S*/g, '$1');
    return s.split(/\n\s*\n/).map(function (p) {
      return p.replace(/\s+/g, ' ').replace(/\s+([.,;:!?)])/g, '$1').replace(/\(\s+/g, '(').replace(/([.!?])\s*\.(\s|$)/g, '$1$2').replace(/^[.,;:\s]+/, '').trim();
    }).filter(function (p) { return /[a-z0-9]/i.test(p) && p.length > 1; });
  }
  function fnv(s) { var x = 0x811c9dc5; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(16); }
  function hashOf(paras) { return fnv(JSON.stringify(paras)); }
  var api = { extract: extract, hashOf: hashOf };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.HubNarrate = api;
})(this);
