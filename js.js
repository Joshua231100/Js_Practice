function groupAnagrams(arr) {
    const map = {};

    for (const word of arr) {
        const count = new Array(26).fill(0);

        for (const char of word) {
            const index = char.charCodeAt(0) - 'a'.charCodeAt(0);
            count[index]++;
        }

        const key = count.join(',');

        if (map[key]) {
            map[key].push(word);
        } else {
            map[key] = [word];
        }
    }

    return Object.values(map);
}

console.log(
    groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
);