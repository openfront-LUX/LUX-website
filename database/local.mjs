// Local Windows development only. Never read a hosting or application database URL.
import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = join(root, '.local');
const data = join(dir, 'pgdata');
const bin = join(root, 'node_modules/@embedded-postgres/windows-x64/native/bin');
const host = '127.0.0.1';
const port = 55432;
const owner = 'lux_owner';
const admin = 'lux_local_admin';
const database = 'lux';
const command = process.argv[2];

function execute(file, args, env = process.env) {
  const result = spawnSync(file, args, { cwd: root, windowsHide: true, stdio: 'inherit', env });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${file} exited with status ${result.status}`);
}

const ctl = join(bin, 'pg_ctl.exe');
function running() {
  const result = spawnSync(ctl, ['status', '-D', data], { windowsHide: true });
  if (result.error) throw result.error;
  if (result.status === 3) return false;
  if (result.status !== 0) throw new Error(result.stderr.toString());
  return true;
}

function secretPath(user) {
  return join(dir, user + '.password');
}

function password(user) {
  const secret = readFileSync(secretPath(user), 'utf8').trim();
  if (!/^[a-f0-9]{64}$/.test(secret)) throw new Error('Invalid local password file');
  return secret;
}

function initialize() {
  mkdirSync(dir, { recursive: true });
  for (const user of [admin, owner]) {
    if (!existsSync(secretPath(user))) {
      writeFileSync(secretPath(user), randomBytes(32).toString('hex') + '\n', { flag: 'wx', mode: 0o600 });
    }
  }
  execute(join(bin, 'initdb.exe'), [
    '-D', data, '-U', admin, '--pwfile=' + secretPath(admin), '--auth=scram-sha-256',
    '--no-locale', '--encoding=UTF8', '--data-checksums',
  ]);
}

async function connect(user, db) {
  const client = new pg.Client({
    host, port, database: db, user, password: password(user), connectionTimeoutMillis: 5000,
  });
  await client.connect();
  return client;
}

async function provision() {
  const client = await connect(admin, 'postgres');
  try {
    if (!(await client.query('SELECT FROM pg_roles WHERE rolname = $1', [owner])).rowCount) {
      // Role DDL takes a literal. Only a validated, locally generated hex value can reach it.
      await client.query(`CREATE ROLE lux_owner LOGIN PASSWORD '${password(owner)}'`);
    }
    if (!(await client.query('SELECT FROM pg_database WHERE datname = $1', [database])).rowCount) {
      await client.query('CREATE DATABASE lux OWNER lux_owner');
    }
    await client.query('REVOKE ALL ON DATABASE lux FROM PUBLIC');
  } finally {
    await client.end();
  }
}

function prisma(...args) {
  execute(process.execPath, ['node_modules/prisma/build/index.js', ...args], {
    ...process.env,
    DATABASE_URL: `postgresql://${owner}:${password(owner)}@${host}:${port}/${database}`,
    CHECKPOINT_DISABLE: '1', PRISMA_HIDE_UPDATE_MESSAGE: '1', PRISMA_TELEMETRY_DISABLED: '1',
  });
}

async function main() {
  if (!['setup', 'start', 'stop', 'status', 'migrate', 'test'].includes(command)) {
    throw new Error('Expected setup, start, stop, status, migrate or test');
  }
  if (!existsSync(join(data, 'PG_VERSION'))) {
    if (command !== 'setup') throw new Error('Run npm run db:setup first');
    initialize();
  }
  const active = running();
  if (command === 'stop') {
    if (active) execute(ctl, ['stop', '-D', data, '-m', 'fast', '-w']);
    return;
  }
  if (!active) {
    if (command === 'status') return console.log('Local PostgreSQL is stopped.');
    execute(ctl, ['start', '-D', data, '-l', join(dir, 'postgres.log'), '-w',
      '-o', `-h ${host} -p ${port} -c timezone=UTC -c log_min_error_statement=panic`]);
  }
  if (command === 'setup') await provision();
  if (command === 'setup' || command === 'migrate') prisma('migrate', 'deploy');
  if (command === 'status' || command === 'test') prisma('migrate', 'status');
  const client = await connect(owner, database);
  try {
    const { rows: [info] } = await client.query('SHOW server_version');
    console.log(`LUX PostgreSQL ${info.server_version} at ${host}:${port}/${database}`);
    if (command === 'test') {
      const { testDatabase } = await import('./test.mjs');
      await testDatabase(client);
    }
  } finally {
    await client.end();
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
