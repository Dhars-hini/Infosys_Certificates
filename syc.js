function longestEvenLengthWord(s) {
    const words = s.trim().split(/\s+/);
    let ans = "00";
    let maxLen = 0;

    for (const w of words) {
        if (w.length % 2 === 0 && w.length > maxLen) {
            ans = w;
            maxLen = w.length;
        }
    }
    return ans;
}

// Example
console.log(longestEvenLengthWord("Time to write great code")); // "Time"
