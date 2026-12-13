# Gantt Scheduler

A scheduling engine, built as a standalone library, that works out the dates of a project and can explain every one of them. A small Gantt screen is its first user. All projects and people are made up.

**Status: early scaffold.** Only a finish to start forward pass and the first database tables exist.

## The hard part

The engine recalculates incrementally: when a task moves, it touches only the tasks that change can reach, and the result has to equal a full recalculation. Every date comes with the chain of rules behind it.

## Milestones

| # | Milestone | Hours (estimate) |
|---|---|---|
| 1 | Forward and backward pass, critical path and brute force reference | 4 |
| 2 | Calendars, lags and fixed dates | 4 |
| 3 | Incremental recalculation, checked against full recalculation | 5 |
| 4 | Explanations for every date, with replay checks | 4 |
| 5 | Conflicts and clear errors | 3 |
| 6 | Daily limits and leveling | 5 |
| 7 | Public library API, PostgreSQL storage and benchmarks | 3 |
| 8 | A thin Gantt screen with dragging and browser tests | 3 |

## Done when

- Dates and critical paths match the brute force reference on 2,000 generated projects.
- After thousands of random edits, the incremental result equals a full recalculation.
- A change in a plan with 5,000 tasks recalculates in under 100 ms.
- Replaying the rules in an explanation gives the same date.
- Leveling never gives a person more than their daily limit.
- Dependency loops and impossible fixed dates are reported with the tasks involved.

## Run

```
npm test
```
