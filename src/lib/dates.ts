const pad = (n: number) => String(n).padStart(2, '0');

export const toKey = (d: Date) => {
    const year = d.getFullYear();
    const month = pad(d.getMonth() + 1);
    const date = pad(d.getDate());

    return `${year}-${month}-${date}`;
}