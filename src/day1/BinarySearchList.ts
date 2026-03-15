export default function bs_list(haystack: number[], needle: number): boolean {
    let low = 0;
    let high = haystack.length;

    while (low < high) {
        let mid = Math.floor(low + (high - low) / 2);
        let curr_val = haystack[mid];
        if (needle === curr_val) {
            return true;
        } else if (needle < curr_val) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }

    return false;
}

