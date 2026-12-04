const pad = (n: number) => String(n).padStart(2, '0');

export const toKey = (d: Date) => {
    const year = d.getFullYear();
    const month = pad(d.getMonth() + 1);
    const date = pad(d.getDate());

    return `${year}-${month}-${date}`;
}

export const fullWeek = (from = new Date()) =>
    Array.from({ length: 7 }, (_, i) => {
        const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);

        return { key: toKey(date), date };
    });

export const dayLabel = (d: Date) =>
    d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });