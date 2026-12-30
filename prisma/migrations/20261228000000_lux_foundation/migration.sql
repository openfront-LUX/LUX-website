BEGIN;

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "clan" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "display_name" TEXT NOT NULL,

    CONSTRAINT "clan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clan_tag" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "clan_id" UUID NOT NULL,
    "tag" TEXT NOT NULL,
    "valid_from" TIMESTAMPTZ(3) NOT NULL,
    "valid_to" TIMESTAMPTZ(3),

    CONSTRAINT "clan_tag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sync_run" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "source" TEXT NOT NULL,
    "scope" TEXT NOT NULL,
    "started_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ended_at" TIMESTAMPTZ(3),
    "status" TEXT NOT NULL DEFAULT 'running',
    "row_count" INTEGER NOT NULL DEFAULT 0,
    "error_code" TEXT,
    "contract_version" TEXT NOT NULL,

    CONSTRAINT "sync_run_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sync_window" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "stream" TEXT NOT NULL,
    "scope_key" TEXT NOT NULL,
    "from_at" TIMESTAMPTZ(3) NOT NULL,
    "to_at" TIMESTAMPTZ(3) NOT NULL,
    "state" TEXT NOT NULL DEFAULT 'pending',
    "checked_at" TIMESTAMPTZ(3),
    "revision" INTEGER NOT NULL DEFAULT 1,
    "run_id" UUID NOT NULL,

    CONSTRAINT "sync_window_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clan_day" (
    "tag_id" UUID NOT NULL,
    "day" DATE NOT NULL,
    "games" INTEGER NOT NULL,
    "wins" INTEGER NOT NULL,
    "losses" INTEGER NOT NULL,
    "coverage" TEXT NOT NULL,
    "observed_at" TIMESTAMPTZ(3) NOT NULL,
    "revision" INTEGER NOT NULL DEFAULT 1,
    "run_id" UUID NOT NULL,

    CONSTRAINT "clan_day_pkey" PRIMARY KEY ("tag_id","day")
);

-- CreateTable
CREATE TABLE "clan_rank_observation" (
    "clan_id" UUID NOT NULL,
    "observed_bucket" TIMESTAMPTZ(3) NOT NULL,
    "rank" INTEGER,
    "weighted_value" DECIMAL(20,6),
    "run_id" UUID NOT NULL,

    CONSTRAINT "clan_rank_observation_pkey" PRIMARY KEY ("clan_id","observed_bucket")
);

-- CreateTable
CREATE TABLE "game" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "provider_game_id" TEXT NOT NULL,
    "started_at" TIMESTAMPTZ(3) NOT NULL,
    "ended_at" TIMESTAMPTZ(3),
    "duration_seconds" INTEGER,
    "map" TEXT,
    "mode" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "revision" INTEGER NOT NULL DEFAULT 1,
    "run_id" UUID NOT NULL,

    CONSTRAINT "game_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "clan_game" (
    "tag_id" UUID NOT NULL,
    "game_id" UUID NOT NULL,
    "side_key" TEXT NOT NULL,
    "outcome" TEXT NOT NULL,
    "player_count" INTEGER,
    "run_id" UUID NOT NULL,

    CONSTRAINT "clan_game_pkey" PRIMARY KEY ("tag_id","game_id","side_key")
);

-- CreateTable
CREATE TABLE "player" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "public_id" TEXT NOT NULL,
    "display_name" TEXT,
    "search_name" TEXT,
    "refreshed_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "player_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "player_game" (
    "player_id" UUID NOT NULL,
    "game_id" UUID NOT NULL,
    "tag_at_play" TEXT,
    "side" TEXT,
    "result" TEXT NOT NULL,
    "observed_at" TIMESTAMPTZ(3) NOT NULL,
    "revision" INTEGER NOT NULL DEFAULT 1,
    "run_id" UUID NOT NULL,

    CONSTRAINT "player_game_pkey" PRIMARY KEY ("player_id","game_id")
);

-- CreateTable
CREATE TABLE "rating_observation" (
    "player_id" UUID NOT NULL,
    "ladder" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "observed_bucket" TIMESTAMPTZ(3) NOT NULL,
    "elo" DECIMAL(12,4) NOT NULL,
    "peak" DECIMAL(12,4),
    "rank" INTEGER,
    "run_id" UUID NOT NULL,

    CONSTRAINT "rating_observation_pkey" PRIMARY KEY ("player_id","ladder","source","observed_bucket")
);

-- CreateTable
CREATE TABLE "publication" (
    "scope" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "covered_from" TIMESTAMPTZ(3) NOT NULL,
    "covered_to" TIMESTAMPTZ(3) NOT NULL,
    "published_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rule_version" TEXT NOT NULL,

    CONSTRAINT "publication_pkey" PRIMARY KEY ("scope")
);

-- CreateIndex
CREATE UNIQUE INDEX "clan_slug_key" ON "clan"("slug");

-- CreateIndex
CREATE INDEX "clan_tag_clan_id_valid_from_idx" ON "clan_tag"("clan_id", "valid_from");

-- CreateIndex
CREATE INDEX "sync_run_source_started_at_idx" ON "sync_run"("source", "started_at" DESC);

-- CreateIndex
CREATE INDEX "sync_window_state_checked_at_idx" ON "sync_window"("state", "checked_at");

-- CreateIndex
CREATE UNIQUE INDEX "sync_window_stream_scope_key_from_at_to_at_key" ON "sync_window"("stream", "scope_key", "from_at", "to_at");

-- CreateIndex
CREATE UNIQUE INDEX "game_provider_game_id_key" ON "game"("provider_game_id");

-- CreateIndex
CREATE INDEX "game_mode_started_at_idx" ON "game"("mode", "started_at" DESC);

-- CreateIndex
CREATE INDEX "game_started_at_id_idx" ON "game"("started_at" DESC, "id");

-- CreateIndex
CREATE INDEX "clan_game_game_id_idx" ON "clan_game"("game_id");

-- CreateIndex
CREATE UNIQUE INDEX "player_public_id_key" ON "player"("public_id");

-- CreateIndex
CREATE INDEX "player_search_name_idx" ON "player"("search_name" text_pattern_ops);

-- CreateIndex
CREATE INDEX "player_game_game_id_player_id_idx" ON "player_game"("game_id", "player_id");

-- CreateIndex
CREATE INDEX "rating_observation_ladder_source_observed_bucket_elo_idx" ON "rating_observation"("ladder", "source", "observed_bucket", "elo" DESC);

-- AddForeignKey
ALTER TABLE "clan_tag" ADD CONSTRAINT "clan_tag_clan_id_fkey" FOREIGN KEY ("clan_id") REFERENCES "clan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sync_window" ADD CONSTRAINT "sync_window_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "sync_run"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_day" ADD CONSTRAINT "clan_day_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "sync_run"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_day" ADD CONSTRAINT "clan_day_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "clan_tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_rank_observation" ADD CONSTRAINT "clan_rank_observation_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "sync_run"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_rank_observation" ADD CONSTRAINT "clan_rank_observation_clan_id_fkey" FOREIGN KEY ("clan_id") REFERENCES "clan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "game" ADD CONSTRAINT "game_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "sync_run"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_game" ADD CONSTRAINT "clan_game_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "sync_run"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_game" ADD CONSTRAINT "clan_game_tag_id_fkey" FOREIGN KEY ("tag_id") REFERENCES "clan_tag"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "clan_game" ADD CONSTRAINT "clan_game_game_id_fkey" FOREIGN KEY ("game_id") REFERENCES "game"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_game" ADD CONSTRAINT "player_game_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_game" ADD CONSTRAINT "player_game_game_id_fkey" FOREIGN KEY ("game_id") REFERENCES "game"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "player_game" ADD CONSTRAINT "player_game_run_id_fkey" FOREIGN KEY ("run_id") REFERENCES "sync_run"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rating_observation" ADD CONSTRAINT "rating_observation_player_id_fkey" FOREIGN KEY ("player_id") REFERENCES "player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
CREATE UNIQUE INDEX "sync_run_id_source_key" ON "sync_run"("id", "source");
ALTER TABLE "rating_observation" ADD CONSTRAINT "rating_observation_run_id_source_fkey"
  FOREIGN KEY ("run_id", "source") REFERENCES "sync_run"("id", "source") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Adjacent ownership intervals are allowed. Concurrent overlapping claims are not.
CREATE EXTENSION IF NOT EXISTS btree_gist;
ALTER TABLE clan ADD CHECK (slug ~ '^[a-z0-9-]+$' AND btrim(display_name) <> '');
ALTER TABLE clan_tag
  ADD CHECK (tag = upper(btrim(tag)) AND tag <> ''),
  ADD CHECK (valid_to > valid_from),
  ADD EXCLUDE USING gist (tag WITH =, tstzrange(valid_from, valid_to, '[)') WITH &&);

ALTER TABLE sync_run
  ADD CHECK (source IN ('manual', 'openfront', 'ofstats')),
  ADD CHECK (row_count >= 0 AND ended_at >= started_at),
  ADD CHECK (status IN ('running', 'complete', 'partial', 'failed')),
  ADD CHECK ((status = 'running') = (ended_at IS NULL)),
  ADD CHECK (btrim(scope) <> '' AND btrim(contract_version) <> '');
ALTER TABLE sync_window
  ADD CHECK (from_at < to_at AND revision > 0),
  ADD CHECK (state IN ('pending', 'partial', 'complete', 'gap', 'invalid'));
ALTER TABLE clan_day
  ADD CHECK (games >= 0 AND wins >= 0 AND losses >= 0 AND wins <= games - losses),
  ADD CHECK (coverage IN ('partial', 'complete') AND revision > 0);
ALTER TABLE clan_rank_observation ADD CHECK (rank > 0);
ALTER TABLE game
  ADD CHECK (btrim(provider_game_id) <> '' AND revision > 0),
  ADD CHECK (ended_at >= started_at AND duration_seconds >= 0),
  ADD CHECK (mode IN ('public_ffa', 'ranked_ffa', 'ranked_1v1', 'ranked_2v2', 'public_team')),
  ADD CHECK (state IN ('pending', 'complete', 'invalid'));
ALTER TABLE clan_game
  ADD CHECK (btrim(side_key) <> '' AND player_count > 0),
  ADD CHECK (outcome IN ('victory', 'defeat', 'incomplete'));
ALTER TABLE player ADD CHECK (btrim(public_id) <> '');
ALTER TABLE player_game
  ADD CHECK (result IN ('victory', 'defeat', 'incomplete') AND revision > 0);
ALTER TABLE rating_observation
  ADD CHECK (ladder IN ('ranked_ffa', 'ranked_1v1', 'ranked_2v2')
             OR (ladder = 'public_ffa' AND source = 'ofstats')),
  ADD CHECK (rank > 0 AND peak >= elo),
  ADD CHECK (elo <> 'NaN' AND peak <> 'NaN');
ALTER TABLE publication ADD CHECK (covered_from < covered_to AND revision > 0);

-- The only permanent seed. Tag ownership dates and historical totals are unverified.
INSERT INTO clan (slug, display_name) VALUES ('lux', 'LUX');
COMMIT;
