/* ============================================================
   1. REVERSE STRING — split/reverse/join (shorthand)
   ============================================================
function reverse(str) {
  const result = str.split('').reverse().join('');
  return result;
}

console.log(reverse('Josh'));
*/


/* ============================================================
   2. REVERSE STRING — manual loop
   ============================================================
function reverse(str) {
  let result = '';
  for (i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}
*/


/* ============================================================
   3. REMOVE DUPLICATES — using Set
   ============================================================
function removeduplicates(arr) {
  const result = [...new Set(arr)];
  return result;
}

console.log(removeduplicates([1, 2, 2, 3, 4, 4, 5]));
*/


/* ============================================================
   4. REMOVE DUPLICATES — filter + indexOf
   ============================================================
function removeduplicates(arr) {
  const result = arr.filter((item, index) => arr.indexOf(item) == index);
  return result;
}
*/


/* ============================================================
   5. REMOVE DUPLICATES — while loop + indexOf
   ============================================================
function removeduplicates(arr) {
  const result = [];
  let i = 0;
  while (i < arr.length) {
    if (arr.indexOf(arr[i]) === i) {
      result.push(arr[i]);
    }
    i++;
  }
  return result;
}
*/


/* ============================================================
   6. REMOVE DUPLICATES — "seen" lookup object
   ============================================================
function removeduplicates(arr) {
  let seen = {};
  let result = [];

  for (let num of arr) {
    if (!seen[num]) {
      seen[num] = true;
      result.push(num);
    }
  }

  return result;
}
*/


/* ============================================================
   7. FIRST NON-REPEATING CHARACTER — nested loop
   ============================================================
function nonrepeat(str) {
  for (let i = 0; i < str.length; i++) {
    let unique = true;
    for (let j = 0; j < str.length; j++) {
      if (i !== j && str[i] === str[j]) {
        unique = false;
        break;
      }
    }

    if (unique) {
      return str[i];
    }
  }
}

console.log(nonrepeat('swiss'));
*/


/* ============================================================
   8. FIRST NON-REPEATING CHARACTER — frequency map
   ============================================================
function nonrepeat(str) {
  const freq = {};

  for (let char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }

  for (let char of str) {
    if (freq[char] === 1) {
      return char;
    }
  }
}
*/


/* ============================================================
   9. ANAGRAM CHECK
   ============================================================
function anagram(str1, str2) {
  let result1 = str1.split('').sort().join('');
  let result2 = str2.split('').sort().join('');

  return result1 == result2 ? true : false;
}

console.log(anagram('silent', 'listen'));
*/


/* ============================================================
   10. LARGEST NUMBER — manual loop
   ============================================================
function largest(arr) {
  max = 0;
  for (let i = 0; i < arr.length; i++) {
    if (max < arr[i]) {
      max = arr[i];
    }
  }
  return max;
}

console.log(largest([3, 7, 2, 9, 5]));
*/


/* ============================================================
   11. LARGEST NUMBER — reduce
   ============================================================
function largest(arr) {
  return arr.reduce((max, num) => (num > max ? num : max));
}
*/


/* ============================================================
   12. SECOND LARGEST NUMBER
   ============================================================
function secondLargest(arr) {
  let max = arr[0];
  let second = arr[1];
  for (let i = 2; i < arr.length; i++) {
    if (max < arr[i]) {
      second = max;
      max = arr[i];
    } else if (arr[i] > second && arr[i] < max) {
      second = arr[i];
    }
  }
  return second;
}

console.log(secondLargest([3, 2, 9, 5, 7, 9, 8, 4]));
*/


/* ============================================================
   13. LONGEST WORD IN A STRING
   ============================================================
function bigstring(str) {
  const result = str.split(' ');
  let max = result[0];
  for (let i = 1; i < result.length; i++) {
    if (result[i].length > max.length) {
      // add = to get the last bigger string if two lengths are same
      max = result[i];
    }
  }
  return max;
}

console.log(bigstring('I love rose'));
*/


/* ============================================================
   14. CHARACTER FREQUENCY COUNT
   ============================================================
function frequency(str) {
  const freq = {};

  for (const char of str) {
    if (freq[char]) {
      freq[char]++;
    } else {
      freq[char] = 1;
    }
  }

  return freq;
}

console.log(frequency('banana'));
*/


/* ============================================================
   15. FIRST NON-REPEATING CHARACTER — nested loop (repeat copy)
   ============================================================
function nonrepeat(str) {
  for (let i = 0; i < str.length; i++) {
    let unique = true;
    for (let j = 0; j < str.length; j++) {
      if (i !== j && str[i] === str[j]) {
        unique = false;
        break;
      }
    }
    if (unique) {
      return str[i];
    }
  }
}

console.log(nonrepeat('swiss'));
*/


/* ============================================================
   16. MOVE ZEROS TO THE END
   ============================================================
function moveZeros(arr) {
  let index = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[index] = arr[i];
      index++;
    }
  }

  while (index < arr.length) {
    arr[index] = 0;
    index++;
  }

  return arr;
}

console.log(moveZeros([1, 0, 2, 0, 3, 4]));
*/


/* ============================================================
   17. FIND MISSING NUMBER — sort & compare
   ============================================================
function findMissing(arr) {
  let sortedarray = arr.sort((a, b) => a - b);

  for (let i = 0; i < sortedarray.length; i++) {
    if (sortedarray[i] !== i + 1) {
      return i + 1;
    }
  }

  return sortedarray.length + 1;
}

console.log(findMissing([3, 2, 4, 5]));
*/


/* ============================================================
   18. FIND MISSING NUMBER — sum formula (better version)
   ============================================================
function findMissing(arr) {
  let n = arr.length + 1;

  let expectedSum = (n * (n + 1)) / 2;

  let actualSum = 0;
  for (let num of arr) {
    actualSum += num;
  }

  return expectedSum - actualSum;
}
*/


/* ============================================================
   19. GROUP WORDS BY LENGTH
   ============================================================
function groupByLength(arr) {
  let result = {};

  for (let word of arr) {
    let len = word.length;

    if (!result[len]) {
      result[len] = [];
    }

    result[len].push(word);
  }

  return result;
}

console.log(groupByLength(['hi', 'hello', 'cat', 'sun', 'javascript']));
*/