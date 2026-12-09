CREATE TABLE task (
  id        serial PRIMARY KEY,
  name      text NOT NULL,
  duration  integer NOT NULL CHECK (duration >= 0)
);
CREATE TABLE dependency (
  before_id  integer NOT NULL REFERENCES task (id) ON DELETE CASCADE,
  after_id   integer NOT NULL REFERENCES task (id) ON DELETE CASCADE,
  lag        integer NOT NULL DEFAULT 0,
  PRIMARY KEY (before_id, after_id),
  CHECK (before_id <> after_id)
);
