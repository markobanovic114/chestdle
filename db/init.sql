-- db/init.sql
-- Runs automatically only when the database volume is created for the first time.

CREATE TABLE korisnik (
    user_id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username       varchar(20)  NOT NULL,
    password_hash  varchar(255) NOT NULL,
    created_at     timestamptz  NOT NULL DEFAULT now(),
    is_admin       boolean      NOT NULL DEFAULT false,
    is_restricted  boolean      NOT NULL DEFAULT false
);

CREATE UNIQUE INDEX uq_korisnik_username ON korisnik (lower(username));

CREATE TABLE soba (
    room_date      date        PRIMARY KEY,
    seed           bigint      NOT NULL,
    layout         jsonb       NOT NULL,
    optimal_score  integer     NOT NULL,
    optimal_path   jsonb       NOT NULL,
    created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE rezultat (
    result_id     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id       integer     NOT NULL REFERENCES korisnik (user_id) ON DELETE CASCADE,
    room_date     date        NOT NULL REFERENCES soba (room_date),
    moves         jsonb       NOT NULL,
    steps         integer     NOT NULL CHECK (steps > 0),
    coins         integer     NOT NULL CHECK (coins BETWEEN 0 AND 6),
    score         integer     NOT NULL,
    submitted_at  timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_rezultat_user_day UNIQUE (user_id, room_date),
    CONSTRAINT chk_rezultat_score CHECK (score = steps - 3 * coins)
);
CREATE INDEX idx_rezultat_datum_score ON rezultat (room_date, score);

CREATE TABLE prijavljivanje (
    attempt_id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username      text        NOT NULL,
    ip_address    inet        NOT NULL,
    attempted_at  timestamptz NOT NULL DEFAULT now(),
    success       boolean     NOT NULL
);
CREATE INDEX idx_prijavljivanje_user_time ON prijavljivanje (username, attempted_at);
CREATE INDEX idx_prijavljivanje_ip_time   ON prijavljivanje (ip_address, attempted_at);