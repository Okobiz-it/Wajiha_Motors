export function reorderByIds<T extends { id: string }>(
  list: T[],
  dragId: string,
  targetId: string
): T[] | null {
  if (!dragId || !targetId || dragId === targetId) return null;
  const fromIdx = list.findIndex((x) => x.id === dragId);
  const toIdx = list.findIndex((x) => x.id === targetId);
  if (fromIdx === -1 || toIdx === -1) return null;
  const next = [...list];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}

export function moveToPageEdge<T extends { id: string }>(
  list: T[],
  dragId: string,
  targetPage: number,
  pageSize: number
): T[] | null {
  const fromIdx = list.findIndex((x) => x.id === dragId);
  if (fromIdx === -1) return null;
  const next = [...list];
  const [moved] = next.splice(fromIdx, 1);
  const targetIdx = Math.min(next.length, Math.max(0, (targetPage - 1) * pageSize));
  next.splice(targetIdx, 0, moved);
  return next;
}
