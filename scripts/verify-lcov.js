const fs = require('fs');

const lcovPath = 'coverage/lcov.info';
const text = fs.readFileSync(lcovPath, 'utf8');

const recs = text.split('end_of_record');
let authBad = false;
let workerBad = false;
let minOthersPct = 100;

function normPath(p) {
  return p.replace(/\\/g, '/');
}

for (const rec of recs) {
  if (!rec.trim()) continue;

  const sfMatch = rec.match(/SF:([^\n]+)/);
  if (!sfMatch) continue;
  const sf = sfMatch[1].trim();
  const norm = normPath(sf);

  const lfMatch = rec.match(/LF:(\d+)/);
  const lhMatch = rec.match(/LH:(\d+)/);
  const LF = lfMatch ? Number(lfMatch[1]) : 0;
  const LH = lhMatch ? Number(lhMatch[1]) : 0;
  const pct = LF > 0 ? (LH / LF) * 100 : 0;

  const isAuth = norm.includes('/src/auth/');
  const isWorker = norm.includes('/src/worker/');

  if (isAuth) {
    if (pct !== 0) authBad = true;
  } else if (isWorker) {
    if (pct !== 0) workerBad = true;
  } else {
    minOthersPct = Math.min(minOthersPct, pct);
  }
}

const ok = !authBad && !workerBad && minOthersPct > 70;

console.log(JSON.stringify({ ok, authBad, workerBad, minOthersPct: Math.round(minOthersPct * 100) / 100 }, null, 2));

process.exit(ok ? 0 : 1);
