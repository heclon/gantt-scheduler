export type Task = { id: string; duration: number; after?: string[] };

/** Earliest finish day per task, finish to start only. Throws on cycles and unknown ids. */
export function earliestFinish(tasks: Task[]): Map<string, number> {
  const byId = new Map(tasks.map((t) => [t.id, t]));
  const done = new Map<string, number>();
  const open = new Set<string>();
  // ponytail: recursive walk, switch to a topological sort for very long chains
  const visit = (id: string): number => {
    const known = done.get(id);
    if (known !== undefined) return known;
    const task = byId.get(id);
    if (!task) throw new Error(`unknown task ${id}`);
    if (open.has(id)) throw new Error(`cycle at ${id}`);
    open.add(id);
    const finish = Math.max(0, ...(task.after ?? []).map(visit)) + task.duration;
    open.delete(id);
    done.set(id, finish);
    return finish;
  };
  for (const t of tasks) visit(t.id);
  return done;
}
