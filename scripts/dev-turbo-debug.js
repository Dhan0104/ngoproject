const { spawn } = require('child_process');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

// Resolve repo root from this script location (more reliable than cwd)
const repoRoot = path.resolve(__dirname, '..');
const LOG_PATH = path.join(repoRoot, 'debug-226dca.log');
const LOG_PATH_TMP = path.join(os.tmpdir(), 'debug-226dca.log');

// #region agent log
try {
  const boot = `${JSON.stringify({
    sessionId: '226dca',
    runId: process.env.DEBUG_RUN_ID || 'pre-fix',
    hypothesisId: 'BOOT',
    location: 'scripts/dev-turbo-debug.js:top',
    message: 'dev-turbo-debug loaded',
    data: { cwd: process.cwd(), __dirname, repoRoot, node: process.version, LOG_PATH, LOG_PATH_TMP },
    timestamp: Date.now(),
  })}\n`;
  fs.appendFileSync(LOG_PATH, boot);
  fs.appendFileSync(LOG_PATH_TMP, boot);
  try {
    console.error(`[dev-turbo-debug] wrote boot log to ${LOG_PATH}`);
    console.error(`[dev-turbo-debug] wrote boot log to ${LOG_PATH_TMP}`);
  } catch {}
} catch {}
// #endregion

function dbg(hypothesisId, message, data) {
  // #region agent log
  const payload = {
    sessionId: '226dca',
    runId: process.env.DEBUG_RUN_ID || 'pre-fix',
    hypothesisId,
    location: 'scripts/dev-turbo-debug.js:dbg',
    message,
    data,
    timestamp: Date.now(),
  };

  // Best-effort local backup so we always have evidence.
  try {
    fs.appendFileSync(LOG_PATH, `${JSON.stringify(payload)}\n`);
  } catch {}
  try {
    fs.appendFileSync(LOG_PATH_TMP, `${JSON.stringify(payload)}\n`);
  } catch {}

  // Prefer the provisioned ingest endpoint (fetch when available).
  try {
    if (typeof fetch === 'function') {
      fetch('http://127.0.0.1:7797/ingest/848b2333-814d-4b55-a894-aa280085cc35', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Debug-Session-Id': '226dca',
        },
        body: JSON.stringify(payload),
      }).catch(() => {});
    } else {
      const req = http.request(
        'http://127.0.0.1:7797/ingest/848b2333-814d-4b55-a894-aa280085cc35',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Debug-Session-Id': '226dca',
          },
        },
        (res) => res.resume()
      );
      req.on('error', () => {});
      req.end(JSON.stringify(payload));
    }
  } catch {}
  // #endregion
}

function safeResolve(spec) {
  try {
    return { ok: true, value: require.resolve(spec) };
  } catch (e) {
    return { ok: false, error: String(e && e.message ? e.message : e) };
  }
}

function exists(p) {
  try {
    return fs.existsSync(p);
  } catch {
    return false;
  }
}

const projectRoot = process.cwd();
const nextBin = path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next');

dbg('A', 'turbo debug runner start', {
  cwd: projectRoot,
  node: process.version,
  platform: process.platform,
  arch: process.arch,
  argv: process.argv,
  env_has_npm_package_json: !!process.env.npm_package_json,
});

dbg('B', 'module resolution probes', {
  resolve_next_pkg: safeResolve('next/package.json'),
  resolve_next_bin: safeResolve('next/dist/bin/next'),
  node_modules_next_pkg_exists: exists(path.join(projectRoot, 'node_modules', 'next', 'package.json')),
  next_bin_exists: exists(nextBin),
  package_json_exists: exists(path.join(projectRoot, 'package.json')),
});

// Prefer the locally installed Next binary to avoid global/npx ambiguity.
const args = ['dev', '--turbo'];
dbg('C', 'spawning next dev --turbo', { command: process.execPath, args: [nextBin, ...args] });

const child = spawn(process.execPath, [nextBin, ...args], {
  cwd: projectRoot,
  env: process.env,
  stdio: 'pipe',
});

child.stdout.on('data', (buf) => {
  const s = String(buf);
  dbg('D', 'next stdout chunk', { chunk: s.slice(0, 2000) });
});

child.stderr.on('data', (buf) => {
  const s = String(buf);
  dbg('E', 'next stderr chunk', { chunk: s.slice(0, 2000) });
});

child.on('error', (err) => {
  dbg('F', 'spawn error', { error: String(err && err.message ? err.message : err) });
});

child.on('close', (code, signal) => {
  dbg('G', 'next process exited', { code, signal });
  process.exit(code == null ? 1 : code);
});

