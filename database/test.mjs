import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

export async function testDatabase(client) {
  const query = (sql, args) => client.query(sql, args);
  const first = async (sql, args) => (await query(sql, args)).rows[0];
  const id = async (sql, args) => (await first(sql + ' RETURNING id', args)).id;

  async function denied(code, sql, args) {
    await query('SAVEPOINT invalid_write');
    await assert.rejects(query(sql, args), { code });
    await query('ROLLBACK TO invalid_write');
  }

  const key = randomUUID();
  await query('BEGIN');
  try {
    const settings = await first(`SELECT current_setting('listen_addresses') AS host,
      current_setting('TimeZone') AS zone, rolsuper, rolcreatedb, rolcreaterole
      FROM pg_roles WHERE rolname = current_user`);
    assert.deepEqual(settings, {
      host: '127.0.0.1', zone: 'UTC', rolsuper: false, rolcreatedb: false, rolcreaterole: false,
    });
    await denied('42501', 'SELECT rolname FROM pg_authid');
    const clan = await first("SELECT id FROM clan WHERE slug = 'lux'");
    assert.ok(clan);
    const addTag = `INSERT INTO clan_tag (clan_id, tag, valid_from, valid_to)
      VALUES ($1, upper($2), $3, $4)`;
    const tag = await id(addTag, [clan.id, key, '2026-01-01', '2026-02-01']);
    await denied('23P01', addTag, [clan.id, key, '2026-01-31', null]);
    await query(addTag, [clan.id, key, '2026-02-01', null]);

    const run = await id(`INSERT INTO sync_run (source, scope, contract_version)
      VALUES ('manual', 'test', 'v1')`);
    const day = `INSERT INTO clan_day (tag_id, day, games, wins, losses, coverage, observed_at, run_id)
      VALUES ($1, '2026-01-05', 3, $2, 1, 'complete', now(), $3)`;
    await denied('23514', day, [tag, 3, run]);
    await query(day, [tag, 2, run]);
    await denied('23505', day, [tag, 2, run]);

    const gameSql = `INSERT INTO game (provider_game_id, started_at, mode, state, run_id)
      VALUES ($1, now(), $2, 'complete', $3)`;
    const game = await id(gameSql, [key, 'public_ffa', run]);
    await denied('23505', gameSql, [key, 'public_ffa', run]);
    await denied('23514', gameSql, [randomUUID(), 'unknown', run]);
    for (const mode of ['ranked_ffa', 'ranked_1v1', 'ranked_2v2', 'public_team']) {
      await query(gameSql, [randomUUID(), mode, run]);
    }

    const result = `INSERT INTO player_game (player_id, game_id, result, observed_at, run_id)
      VALUES ($1, $2, $3, now(), $4)`;
    const player = `INSERT INTO player (public_id, display_name) VALUES ($1, 'Shared name')`;
    const winner = await id(player, [key]);
    await query(result, [winner, game, 'victory', run]);
    await denied('23505', result, [winner, game, 'defeat', run]);
    await denied('23503', result, [randomUUID(), game, 'defeat', run]);
    for (const outcome of ['defeat', 'defeat', 'incomplete']) {
      await query(result, [await id(player, [randomUUID()]), game, outcome, run]);
    }
    assert.deepEqual(await first(`SELECT count(DISTINCT game_id)::int AS lobbies,
      count(*)::int AS entries, count(*) FILTER (WHERE result != 'incomplete')::int AS decided,
      count(*) FILTER (WHERE result = 'victory')::int AS wins FROM player_game WHERE game_id = $1`,
      [game]), { lobbies: 1, entries: 4, decided: 3, wins: 1 });

    const rating = `INSERT INTO rating_observation (player_id, ladder, source, observed_bucket, elo, run_id)
      VALUES ($1, $2, $3, now(), 1250, $4)`;
    await denied('23514', rating, [winner, 'public_ffa', 'manual', run]);
    await denied('23503', rating, [winner, 'ranked_ffa', 'openfront', run]);
    for (const ladder of ['ranked_ffa', 'ranked_1v1', 'ranked_2v2']) {
      await query(rating, [winner, ladder, 'manual', run]);
    }
    await denied('23505', rating, [winner, 'ranked_ffa', 'manual', run]);
  } finally {
    await query('ROLLBACK');
  }
  assert.equal((await query('SELECT FROM player WHERE public_id = $1', [key])).rowCount, 0);
  console.log('Local access, constraints, FFA totals and rating history passed. Test data rolled back.');
}
