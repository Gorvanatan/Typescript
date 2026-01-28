// (a) count all characters in a string (spaces are counted)
function countAllChars(input: string): number {
    return input.length;
}

// (b) count characters excluding leading and trailing spaces (spaces in between words are counted)
function countTrimmedChars(input: string): number {
    return input.trim().length;
}

// (c) combined function with optional parameter
function countChars(input: string, excludeSpaces?: boolean): number {
    if (excludeSpaces) {
        return input.trim().length;
    }
    return input.length;
}

// test cases (proof it works)
console.log(countAllChars("test 1"));          // 6
console.log(countTrimmedChars(" test 1 "));    // 6
console.log(countChars(" test 1  "));           // 9
console.log(countChars(" test 11 ", true));    // 7