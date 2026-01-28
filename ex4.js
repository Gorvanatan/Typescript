// (a) Count all characters in a string (spaces are counted)
function countAllChars(input) {
    return input.length;
}
// (b) Count characters excluding leading and trailing spaces (spaces in between words are counted)
function countTrimmedChars(input) {
    return input.trim().length;
}
// (c) Combined function with optional parameter
function countChars(input, excludeSpaces) {
    if (excludeSpaces) {
        return input.trim().length;
    }
    return input.length;
}
// Test cases (proof it works)
console.log(countAllChars("test 1")); // 7
console.log(countTrimmedChars(" test 1 ")); // 6
console.log(countChars(" test 1  ")); // 9
console.log(countChars(" test 11 ", true)); // 7
