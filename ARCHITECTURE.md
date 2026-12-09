# Architecture

Planned design. Only `src/schedule.ts` and `db/migrations` exist today.

```
Gantt chart / Kanban <--WebSocket--> API --> PostgreSQL
                                      |
                              scheduling engine
```

- The engine is a pure function from tasks and calendars to dates. It has no I/O.
- The browser and the server run the same engine.
