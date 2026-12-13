# Architecture

Planned design. Only `src/schedule.ts` and `db/migrations` exist today.

```
thin Gantt screen -> library API -> scheduling engine (incremental, with explanations)
                                          |
                                   PostgreSQL storage
brute force reference -> checks the engine
```

- The engine is a standalone library. It has no I/O.
- Every computed date keeps the rules that produced it.
