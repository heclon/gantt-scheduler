# Gantt Scheduler

A planning tool where the plan reschedules itself. When one task slips, every date that depends on it moves. All projects and people are made up.

**Status: early scaffold.** Only a finish to start forward pass and the first database tables exist.

## Milestones

| # | Milestone | Hours (estimate) |
|---|---|---|
| 1 | Scheduling engine and a brute force reference | 5 |
| 2 | Working calendars, lags and fixed dates | 3 |
| 3 | API and PostgreSQL storage | 3 |
| 4 | Gantt chart with dragging | 5 |
| 5 | Kanban board on the same data | 2 |
| 6 | People, workload limits and leveling | 5 |
| 7 | Baselines and shared editing | 5 |
| 8 | PDF export and browser tests | 3 |

## Done when

- Dates and critical paths match the brute force reference on 2,000 generated projects.
- 500 scripted drag edits never break a dependency.
- A change in a plan with 5,000 tasks recalculates in under 100 ms.
- Leveling never gives a person more than their daily limit.
- Clients editing at the same time end with the same plan.

## Run

```
npm test
```
