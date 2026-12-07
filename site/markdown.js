// Petit rendu Markdown vers HTML (tout le texte est échappé).

export function echapper(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const MOTS_CLES = new Set(
  ("const let var function return if else for while do break continue switch case default new class extends " +
    "import export from throw try catch finally typeof instanceof in of async await yield static get set delete void this super").split(" "),
);
const LITTERAUX = new Set(["true", "false", "null", "undefined", "NaN", "Infinity"]);

const RE_JS =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|(0x[\da-fA-F]+|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?n?\b)|([A-Za-z_$][\w$]*)|([\s\S])/g;

export function colorerJs(code) {
  let sortie = "";
  RE_JS.lastIndex = 0;
  let m;
  while ((m = RE_JS.exec(code)) !== null) {
    if (m[1] !== undefined) sortie += `<span class="tok-com">${echapper(m[1])}</span>`;
    else if (m[2] !== undefined) sortie += `<span class="tok-str">${echapper(m[2])}</span>`;
    else if (m[3] !== undefined) sortie += `<span class="tok-num">${echapper(m[3])}</span>`;
    else if (m[4] !== undefined) {
      const mot = m[4];
      if (MOTS_CLES.has(mot)) sortie += `<span class="tok-kw">${mot}</span>`;
      else if (LITTERAUX.has(mot)) sortie += `<span class="tok-lit">${mot}</span>`;
      else if (code[RE_JS.lastIndex] === "(") sortie += `<span class="tok-fn">${echapper(mot)}</span>`;
      else sortie += echapper(mot);
    } else sortie += echapper(m[5]);
  }
  return sortie;
}

export function rendreInline(texte) {
  const codes = [];
  let t = echapper(texte).replace(/`([^`]+)`/g, (_, c) => {
    codes.push(`<code>${c}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, titre, url) => {
    if (!/^(https?:\/\/|#|\/|\.)/.test(url)) return titre;
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${titre}</a>`;
  });
  t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  t = t.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, "$1<em>$2</em>");
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
}

const RE_PUCE = /^\s*[-*]\s+(.*)$/;
const RE_NUM = /^\s*\d+\.\s+(.*)$/;
const RE_TABLE_SEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;

function cellules(ligne) {
  return ligne.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
}

function debutBloc(ligne, suivante) {
  return (
    /^```/.test(ligne) ||
    /^#{1,6}\s/.test(ligne) ||
    /^>/.test(ligne) ||
    RE_PUCE.test(ligne) ||
    RE_NUM.test(ligne) ||
    /^-{3,}\s*$/.test(ligne) ||
    (/^\s*\|/.test(ligne) && suivante !== undefined && RE_TABLE_SEP.test(suivante))
  );
}

export function rendreMarkdown(source) {
  const lignes = String(source).replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  let i = 0;
  while (i < lignes.length) {
    const l = lignes[i];
    if (l.trim() === "") { i++; continue; }

    const fence = /^```\s*(\w*)/.exec(l);
    if (fence) {
      const lang = fence[1].toLowerCase();
      const corps = [];
      i++;
      while (i < lignes.length && !/^```/.test(lignes[i])) corps.push(lignes[i++]);
      i++;
      const code = corps.join("\n");
      const rendu = ["js", "javascript", "mjs", ""].includes(lang) ? colorerJs(code) : echapper(code);
      html.push(`<pre class="code"><code>${rendu}</code></pre>`);
      continue;
    }
    const titre = /^(#{1,6})\s+(.*)$/.exec(l);
    if (titre) {
      const n = titre[1].length;
      html.push(`<h${n}>${rendreInline(titre[2])}</h${n}>`);
      i++;
      continue;
    }
    if (/^-{3,}\s*$/.test(l)) { html.push("<hr>"); i++; continue; }
    if (/^>/.test(l)) {
      const corps = [];
      while (i < lignes.length && /^>/.test(lignes[i])) corps.push(lignes[i++].replace(/^>\s?/, ""));
      html.push(`<blockquote>${rendreMarkdown(corps.join("\n"))}</blockquote>`);
      continue;
    }
    if (/^\s*\|/.test(l) && i + 1 < lignes.length && RE_TABLE_SEP.test(lignes[i + 1])) {
      const entete = cellules(l);
      i += 2;
      const rangees = [];
      while (i < lignes.length && /^\s*\|/.test(lignes[i])) rangees.push(cellules(lignes[i++]));
      html.push(
        `<table><thead><tr>${entete.map((c) => `<th>${rendreInline(c)}</th>`).join("")}</tr></thead><tbody>` +
          rangees.map((r) => `<tr>${r.map((c) => `<td>${rendreInline(c)}</td>`).join("")}</tr>`).join("") +
          "</tbody></table>",
      );
      continue;
    }
    const ordonnee = RE_NUM.test(l);
    if (ordonnee || RE_PUCE.test(l)) {
      const re = ordonnee ? RE_NUM : RE_PUCE;
      const items = [];
      while (i < lignes.length) {
        const m = re.exec(lignes[i]);
        if (m) {
          items.push(m[1]);
          i++;
        } else if (/^\s+\S/.test(lignes[i]) && items.length && !RE_PUCE.test(lignes[i]) && !RE_NUM.test(lignes[i])) {
          items[items.length - 1] += " " + lignes[i].trim();
          i++;
        } else break;
      }
      const balise = ordonnee ? "ol" : "ul";
      html.push(`<${balise}>${items.map((x) => `<li>${rendreInline(x)}</li>`).join("")}</${balise}>`);
      continue;
    }
    const para = [l];
    i++;
    while (i < lignes.length && lignes[i].trim() !== "" && !debutBloc(lignes[i], lignes[i + 1])) para.push(lignes[i++]);
    html.push(`<p>${rendreInline(para.join(" "))}</p>`);
  }
  return html.join("\n");
}
