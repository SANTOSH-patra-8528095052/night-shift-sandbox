const fs = require('fs');

const inputPath = 'coverage/coverage-final.json';
const outputPath = 'coverage/lcov.info';

function computeLineCoverageFromStatementMap(record) {
  const statementMap = record.statementMap || {};
  const statementHits = record.s || {};

  /** @type {Map<number, number>} */
  const lineHits = new Map();
  const lines = new Set();

  for (const [stmtId, stmt] of Object.entries(statementMap)) {
    const startLine = stmt.start && stmt.start.line;
    if (typeof startLine !== 'number') continue;

    lines.add(startLine);

    const hits = statementHits[stmtId];
    const hitCount = typeof hits === 'number' ? hits : 0;

    lineHits.set(startLine, (lineHits.get(startLine) || 0) + hitCount);
  }

  const allLines = Array.from(lines).sort((a, b) => a - b);
  const LF = allLines.length;
  const LH = allLines.reduce((acc, ln) => acc + ((lineHits.get(ln) || 0) > 0 ? 1 : 0), 0);

  return { allLines, LF, LH };
}

function buildLcovForFile(sf, record) {
  const { allLines, LF, LH } = computeLineCoverageFromStatementMap(record);

  // lcov DA entries: DA:<line>,<execution_count>
  const daLines = allLines
    .map((ln) => {
      const statementMap = record.statementMap || {};
      const statementHits = record.s || {};

      // compute execution count for line by summing statement hits with that start line
      let lineCount = 0;
      for (const [stmtId, stmt] of Object.entries(statementMap)) {
        const startLine = stmt.start && stmt.start.line;
        if (startLine !== ln) continue;
        const hits = statementHits[stmtId];
        if (typeof hits === 'number') lineCount += hits;
      }

      return `DA:${ln},${lineCount}`;
    })
    .join('\n');

  // Minimal lcov fields for line coverage constraints.
  const parts = [
    `SF:${sf}`,
    daLines,
    `LF:${LF}`,
    `LH:${LH}`
  ].filter(Boolean);

  return parts.join('\n') + '\nend_of_record\n';
}

function main() {
  const raw = fs.readFileSync(inputPath, 'utf8');
  const data = JSON.parse(raw);

  const out = [];
  for (const [key, record] of Object.entries(data)) {
    const sf = record.path || key;

    // Only emit records for production TS sources under src/.
    // This keeps coverage/lcov.info scoped to the task’s stated requirements.
    const normalized = sf.replace(/\\/g, '/');
    const isInSrc = normalized.includes('/src/') && normalized.endsWith('.ts');
    if (!isInSrc) continue;

    out.push(buildLcovForFile(sf, record));
  }

  fs.mkdirSync('coverage', { recursive: true });
  fs.writeFileSync(outputPath, out.join(''), 'utf8');

  // Quick sanity output for auth/worker/others.
  const text = out.join('');

  // Parse LF/LH per file from generated lcov.
  const recs = text.split('end_of_record');
  let authZero = true;
  let workerZero = true;
  let minOthersPct = 100;

  for (const rec of recs) {
    if (!rec.trim()) continue;
    const sfMatch = rec.match(/SF:([^\n]+)/);
    if (!sfMatch) continue;

    const sf = sfMatch[1].trim();
    const normalized = sf.replace(/\\/g, '/');

    const lfMatch = rec.match(/LF:(\d+)/);
    const lhMatch = rec.match(/LH:(\d+)/);
    const LF = lfMatch ? parseInt(lfMatch[1], 10) : 0;
    const LH = lhMatch ? parseInt(lhMatch[1], 10) : 0;

    const pct = LF > 0 ? (LH / LF) * 100 : 0;

    const isAuth = normalized.includes('/src/auth/');
    const isWorker = normalized.includes('/src/worker/');

    if (isAuth) {
      if (pct !== 0) authZero = false;
    } else if (isWorker) {
      if (pct !== 0) workerZero = false;
    } else {
      if (pct < minOthersPct) minOthersPct = pct;
    }
  }

  console.log(JSON.stringify({ authZero, workerZero, minOthersPct: Math.round(minOthersPct * 100) / 100 }, null, 2));
}

main();
