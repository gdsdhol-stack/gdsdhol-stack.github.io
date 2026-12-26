import JSZip from 'jszip';

// OOXML namespaces (matches docx_processor.py)
const W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const XML_NS = 'http://www.w3.org/XML/1998/namespace';
const CP_NS = 'http://schemas.openxmlformats.org/package/2006/metadata/core-properties';
const DC_NS = 'http://purl.org/dc/elements/1.1/';
const DCTERMS_NS = 'http://purl.org/dc/terms/';
const EP_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/extended-properties';

// Invisible / zero-width / bidi-control characters to REMOVE completely
const INVISIBLE_CHAR_LIST = [
  '\u00ad', // SOFT HYPHEN
  '\u034f', // COMBINING GRAPHEME JOINER
  '\u061c', // ARABIC LETTER MARK
  '\u115f', // HANGUL CHOSEONG FILLER
  '\u1160', // HANGUL JUNGSEONG FILLER
  '\u17b4', // KHMER VOWEL INHERENT AQ
  '\u17b5', // KHMER VOWEL INHERENT AA
  '\u180e', // MONGOLIAN VOWEL SEPARATOR
  '\u200b', // ZERO WIDTH SPACE
  '\u200c', // ZERO WIDTH NON-JOINER
  '\u200d', // ZERO WIDTH JOINER
  '\u200e', // LEFT-TO-RIGHT MARK
  '\u200f', // RIGHT-TO-LEFT MARK
  '\u202a', '\u202b', '\u202c', '\u202d', '\u202e', // Bidi embedding/override controls
  '\u2060', // WORD JOINER
  '\u2061', '\u2062', '\u2063', '\u2064', // Invisible math operators/separators
  '\u2066', '\u2067', '\u2068', '\u2069', // Bidi isolate controls
  '\u3164', // HANGUL FILLER
  '\ufeff', // ZERO WIDTH NO-BREAK SPACE / BOM
  '\uffa0', // HALFWIDTH HANGUL FILLER
];

const CHAR_LABELS: Record<string, string> = {
  '\u00ad': 'SOFT HYPHEN',
  '\u00a0': 'NO-BREAK SPACE',
  '\u034f': 'COMBINING GRAPHEME JOINER',
  '\u061c': 'ARABIC LETTER MARK',
  '\u115f': 'HANGUL CHOSEONG FILLER',
  '\u1160': 'HANGUL JUNGSEONG FILLER',
  '\u1680': 'OGHAM SPACE MARK',
  '\u17b4': 'KHMER VOWEL INHERENT AQ',
  '\u17b5': 'KHMER VOWEL INHERENT AA',
  '\u180e': 'MONGOLIAN VOWEL SEPARATOR',
  '\u2000': 'EN QUAD',
  '\u2001': 'EM QUAD',
  '\u2002': 'EN SPACE',
  '\u2003': 'EM SPACE',
  '\u2004': 'THREE-PER-EM SPACE',
  '\u2005': 'FOUR-PER-EM SPACE',
  '\u2006': 'SIX-PER-EM SPACE',
  '\u2007': 'FIGURE SPACE',
  '\u2008': 'PUNCTUATION SPACE',
  '\u2009': 'THIN SPACE',
  '\u200a': 'HAIR SPACE',
  '\u200b': 'ZERO WIDTH SPACE',
  '\u200c': 'ZERO WIDTH NON-JOINER',
  '\u200d': 'ZERO WIDTH JOINER',
  '\u200e': 'LEFT-TO-RIGHT MARK',
  '\u200f': 'RIGHT-TO-LEFT MARK',
  '\u202a': 'LEFT-TO-RIGHT EMBEDDING',
  '\u202b': 'RIGHT-TO-LEFT EMBEDDING',
  '\u202c': 'POP DIRECTIONAL FORMATTING',
  '\u202d': 'LEFT-TO-RIGHT OVERRIDE',
  '\u202e': 'RIGHT-TO-LEFT OVERRIDE',
  '\u202f': 'NARROW NO-BREAK SPACE',
  '\u205f': 'MEDIUM MATHEMATICAL SPACE',
  '\u2060': 'WORD JOINER',
  '\u2061': 'FUNCTION APPLICATION',
  '\u2062': 'INVISIBLE TIMES',
  '\u2063': 'INVISIBLE SEPARATOR',
  '\u2064': 'INVISIBLE PLUS',
  '\u2066': 'LEFT-TO-RIGHT ISOLATE',
  '\u2067': 'RIGHT-TO-LEFT ISOLATE',
  '\u2068': 'FIRST STRONG ISOLATE',
  '\u2069': 'POP DIRECTIONAL ISOLATE',
  '\u3000': 'IDEOGRAPHIC SPACE',
  '\u3164': 'HANGUL FILLER',
  '\ufeff': 'BOM / ZERO WIDTH NO-BREAK SPACE',
  '\uffa0': 'HALFWIDTH HANGUL FILLER',
};

const INVISIBLE_REMOVE_RE = new RegExp(
  `[${INVISIBLE_CHAR_LIST.join('')}\\u{E0000}-\\u{E007F}]`,
  'gu'
);

const ODD_SPACE_RE = /[\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g;

const CORE_TEXT_TAGS: Array<[string, string]> = [
  [DC_NS, 'creator'],
  [CP_NS, 'lastModifiedBy'],
  [DC_NS, 'title'],
  [DC_NS, 'subject'],
  [DC_NS, 'description'],
  [CP_NS, 'keywords'],
  [CP_NS, 'category'],
  [CP_NS, 'contentStatus'],
  [DC_NS, 'identifier'],
  [DC_NS, 'language'],
  [CP_NS, 'version'],
];

const CORE_DATE_TAGS: Array<[string, string]> = [
  [DCTERMS_NS, 'created'],
  [DCTERMS_NS, 'modified'],
  [CP_NS, 'lastPrinted'],
];

const APP_SENSITIVE_TAGS: Array<[string, string]> = [
  [EP_NS, 'Company'],
  [EP_NS, 'Manager'],
  [EP_NS, 'HyperlinkBase'],
];

export interface CleanOptions {
  stripUnicode: boolean;
  normalizeOddSpaces: boolean;
  clearMetadata: boolean;
  skipFieldContents: boolean;
  cleanExtraParts: boolean;
}

export interface CharFinding {
  codePoint: string;
  label: string;
  action: 'removed' | 'normalized';
  count: number;
}

export interface CleanReport {
  originalBytes: number;
  cleanedBytes: number;
  outputFilename: string;
  bodyRemoved: number;
  bodyNormalizedSpaces: number;
  tableRemoved: number;
  tableNormalizedSpaces: number;
  extraPartsRemoved: number;
  extraPartsNormalizedSpaces: number;
  protectedFieldsSkipped: number;
  coreFieldsCleared: string[];
  coreDatesRemoved: string[];
  appFieldsCleared: string[];
  findings: CharFinding[];
  cleanedBlob: Blob;
}

function formatCodePoint(char: string): string {
  const cp = char.codePointAt(0) ?? 0;
  return `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`;
}

function labelForChar(char: string): string {
  if (CHAR_LABELS[char]) return CHAR_LABELS[char];
  const cp = char.codePointAt(0) ?? 0;
  if (cp >= 0xe0000 && cp <= 0xe007f) return 'UNICODE TAG CHARACTER';
  return 'INVISIBLE CONTROL';
}

function parseXmlStrict(xmlText: string, partName: string): Document {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');
  const parseError = doc.querySelector('parsererror');
  if (parseError) {
    throw new Error(`Could not parse XML inside "${partName}". The .docx file may be damaged.`);
  }
  return doc;
}

function serializeXml(doc: Document, originalText: string): string {
  const serialized = new XMLSerializer().serializeToString(doc);
  if (serialized.startsWith('<?xml')) {
    return serialized;
  }
  const declMatch = originalText.match(/^<\?xml[^>]*\?>/);
  const decl = declMatch ? declMatch[0] : '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  return `${decl}${serialized}`;
}

function recordFinding(
  map: Map<string, CharFinding>,
  char: string,
  action: 'removed' | 'normalized'
): void {
  const codePoint = formatCodePoint(char);
  const key = `${action}:${codePoint}`;
  const existing = map.get(key);
  if (existing) {
    existing.count += 1;
  } else {
    map.set(key, {
      codePoint,
      label: labelForChar(char),
      action,
      count: 1,
    });
  }
}

function cleanText(
  text: string,
  options: CleanOptions,
  findings: Map<string, CharFinding>
): { cleaned: string; removed: number; normalized: number } {
  let cleaned = text;
  let removed = 0;
  let normalized = 0;

  if (options.stripUnicode) {
    cleaned = cleaned.replace(INVISIBLE_REMOVE_RE, (ch) => {
      removed += 1;
      recordFinding(findings, ch, 'removed');
      return '';
    });
  }

  if (options.normalizeOddSpaces) {
    cleaned = cleaned.replace(ODD_SPACE_RE, (ch) => {
      normalized += 1;
      recordFinding(findings, ch, 'normalized');
      return ' ';
    });
  }

  return { cleaned, removed, normalized };
}

function setWtText(el: Element, text: string): void {
  el.textContent = text;
  if (text.length > 0 && (/^\s/.test(text) || /\s$/.test(text))) {
    el.setAttributeNS(XML_NS, 'xml:space', 'preserve');
  } else {
    el.removeAttributeNS(XML_NS, 'space');
  }
}

interface WalkStats {
  bodyRemoved: number;
  bodyNormalized: number;
  tableRemoved: number;
  tableNormalized: number;
  protectedFieldsSkipped: number;
}

function cleanWordXml(
  root: Element,
  options: CleanOptions,
  findings: Map<string, CharFinding>,
  treatAllAsExtra = false
): WalkStats {
  const stats: WalkStats = {
    bodyRemoved: 0,
    bodyNormalized: 0,
    tableRemoved: 0,
    tableNormalized: 0,
    protectedFieldsSkipped: 0,
  };

  function walk(node: Element, inTable: boolean, inSimpleField: boolean, fldDepth: number): number {
    const isW = node.namespaceURI === W_NS;
    const local = node.localName;

    if (isW && local === 'tbl') {
      inTable = true;
    }

    if (isW && local === 'fldSimple') {
      if (options.skipFieldContents) {
        stats.protectedFieldsSkipped += 1;
        return fldDepth;
      }
      inSimpleField = true;
    }

    if (isW && local === 'fldChar') {
      const ftype = node.getAttributeNS(W_NS, 'fldCharType');
      if (ftype === 'begin') {
        fldDepth += 1;
        if (options.skipFieldContents && fldDepth === 1) {
          stats.protectedFieldsSkipped += 1;
        }
      } else if (ftype === 'end' && fldDepth > 0) {
        fldDepth -= 1;
      }
      return fldDepth;
    }

    if (isW && local === 't') {
      const protectedRun = options.skipFieldContents && (inSimpleField || fldDepth > 0);
      if (!protectedRun && node.textContent) {
        const res = cleanText(node.textContent, options, findings);
        if (res.removed > 0 || res.normalized > 0) {
          setWtText(node, res.cleaned);
          if (!treatAllAsExtra && inTable) {
            stats.tableRemoved += res.removed;
            stats.tableNormalized += res.normalized;
          } else {
            stats.bodyRemoved += res.removed;
            stats.bodyNormalized += res.normalized;
          }
        }
      }
      return fldDepth;
    }

    for (const child of Array.from(node.children)) {
      fldDepth = walk(child, inTable, inSimpleField, fldDepth);
    }
    return fldDepth;
  }

  walk(root, false, false, 0);
  return stats;
}

function scrubCoreXml(xmlText: string): {
  xml: string;
  fieldsCleared: string[];
  datesRemoved: string[];
} {
  const doc = parseXmlStrict(xmlText, 'docProps/core.xml');
  const fieldsCleared: string[] = [];
  const datesRemoved: string[] = [];

  for (const [ns, local] of CORE_TEXT_TAGS) {
    const els = Array.from(doc.getElementsByTagNameNS(ns, local));
    for (const el of els) {
      if ((el.textContent ?? '').trim().length > 0) {
        fieldsCleared.push(local);
      }
      el.textContent = '';
    }
  }

  for (const [ns, local] of CORE_DATE_TAGS) {
    const els = Array.from(doc.getElementsByTagNameNS(ns, local));
    for (const el of els) {
      datesRemoved.push(local);
      el.parentNode?.removeChild(el);
    }
  }

  const revisions = Array.from(doc.getElementsByTagNameNS(CP_NS, 'revision'));
  for (const rev of revisions) {
    if ((rev.textContent ?? '').trim() !== '1' && (rev.textContent ?? '').trim() !== '') {
      fieldsCleared.push('revision');
    }
    rev.textContent = '1';
  }

  return {
    xml: serializeXml(doc, xmlText),
    fieldsCleared: [...new Set(fieldsCleared)],
    datesRemoved: [...new Set(datesRemoved)],
  };
}

function scrubAppXml(xmlText: string): { xml: string; fieldsCleared: string[] } {
  const doc = parseXmlStrict(xmlText, 'docProps/app.xml');
  const fieldsCleared: string[] = [];

  for (const [ns, local] of APP_SENSITIVE_TAGS) {
    const els = Array.from(doc.getElementsByTagNameNS(ns, local));
    for (const el of els) {
      if ((el.textContent ?? '').trim().length > 0) {
        fieldsCleared.push(local);
      }
      el.textContent = '';
    }
  }

  return {
    xml: serializeXml(doc, xmlText),
    fieldsCleared: [...new Set(fieldsCleared)],
  };
}

function buildOutputFilename(filename: string): string {
  const base = filename.replace(/\.docx$/i, '');
  return `${base || 'manuscript'}_cleaned.docx`;
}

export async function cleanDocxFile(file: File, options: CleanOptions): Promise<CleanReport> {
  if (!/\.docx$/i.test(file.name)) {
    throw new Error('Please upload a valid .docx Word document (not .doc or .pdf).');
  }

  const buffer = await file.arrayBuffer();
  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(buffer);
  } catch {
    throw new Error('Could not open this file as a .docx archive. Check that it is not password-protected or corrupted.');
  }

  const documentEntry = zip.file('word/document.xml');
  if (!documentEntry) {
    throw new Error('This file is missing word/document.xml and does not appear to be a valid .docx manuscript.');
  }

  const findings = new Map<string, CharFinding>();
  let bodyRemoved = 0;
  let bodyNormalizedSpaces = 0;
  let tableRemoved = 0;
  let tableNormalizedSpaces = 0;
  let extraPartsRemoved = 0;
  let extraPartsNormalizedSpaces = 0;
  let protectedFieldsSkipped = 0;
  let coreFieldsCleared: string[] = [];
  let coreDatesRemoved: string[] = [];
  let appFieldsCleared: string[] = [];

  // 1. Clean word/document.xml
  if (options.stripUnicode || options.normalizeOddSpaces) {
    const docText = await documentEntry.async('string');
    const xmlDoc = parseXmlStrict(docText, 'word/document.xml');
    const stats = cleanWordXml(xmlDoc.documentElement, options, findings, false);
    bodyRemoved += stats.bodyRemoved;
    bodyNormalizedSpaces += stats.bodyNormalized;
    tableRemoved += stats.tableRemoved;
    tableNormalizedSpaces += stats.tableNormalized;
    protectedFieldsSkipped += stats.protectedFieldsSkipped;
    zip.file('word/document.xml', serializeXml(xmlDoc, docText));

    // 2. Optionally clean headers, footers, footnotes, and endnotes
    if (options.cleanExtraParts) {
      const extraPartRe = /^word\/(header\d*|footer\d*|footnotes|endnotes)\.xml$/;
      const extraNames = Object.keys(zip.files).filter((name) => extraPartRe.test(name));
      for (const name of extraNames) {
        const entry = zip.file(name);
        if (!entry) continue;
        const partText = await entry.async('string');
        const partDoc = parseXmlStrict(partText, name);
        const pStats = cleanWordXml(partDoc.documentElement, options, findings, true);
        extraPartsRemoved += pStats.bodyRemoved;
        extraPartsNormalizedSpaces += pStats.bodyNormalized;
        protectedFieldsSkipped += pStats.protectedFieldsSkipped;
        zip.file(name, serializeXml(partDoc, partText));
      }
    }
  }

  // 3. Scrub docProps/core.xml and docProps/app.xml metadata
  if (options.clearMetadata) {
    const coreEntry = zip.file('docProps/core.xml');
    if (coreEntry) {
      const coreText = await coreEntry.async('string');
      const scrubbed = scrubCoreXml(coreText);
      coreFieldsCleared = scrubbed.fieldsCleared;
      coreDatesRemoved = scrubbed.datesRemoved;
      zip.file('docProps/core.xml', scrubbed.xml);
    }

    const appEntry = zip.file('docProps/app.xml');
    if (appEntry) {
      const appText = await appEntry.async('string');
      const scrubbed = scrubAppXml(appText);
      appFieldsCleared = scrubbed.fieldsCleared;
      zip.file('docProps/app.xml', scrubbed.xml);
    }
  }

  const cleanedBytes = await zip.generateAsync({
    type: 'uint8array',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  const sortedFindings = Array.from(findings.values()).sort((a, b) => b.count - a.count);

  return {
    originalBytes: buffer.byteLength,
    cleanedBytes: cleanedBytes.byteLength,
    outputFilename: buildOutputFilename(file.name),
    bodyRemoved,
    bodyNormalizedSpaces,
    tableRemoved,
    tableNormalizedSpaces,
    extraPartsRemoved,
    extraPartsNormalizedSpaces,
    protectedFieldsSkipped,
    coreFieldsCleared,
    coreDatesRemoved,
    appFieldsCleared,
    findings: sortedFindings,
    cleanedBlob: new Blob([cleanedBytes], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    }),
  };
}
