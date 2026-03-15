export default function two_crystal_balls(breaks: boolean[]): number {
    const jump = Math.floor(Math.sqrt(breaks.length));
    let i = jump;
    for (i; i < breaks.length; i++) {
        if (breaks[i]) {
            break;
        }
    }
    i -= jump;
    for (let j = 0; j <= i && i < breaks.length; i++, j++) {
        if (breaks[j]) {
            return j;
        }
    }
    return -1;
}

