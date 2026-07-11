/* ============================================================
   1. SUM OF ARRAY (reduce)
   ============================================================
function sum(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

console.log(sum([1, 2, 3, 4]));
*/


/* ============================================================
   2. FILTER EVEN NUMBERS
   ============================================================
function deletef(arr) {
  return arr.filter((i) => i % 2 === 0);
}

console.log(deletef([1, 2, 3, 4]));
*/


/* ============================================================
   3. DOUBLE EACH ELEMENT (map)
   ============================================================
function mapp(arr) {
  return arr.map((a) => a * 2);
}

console.log(mapp([1, 2, 3, 4]));
*/


/* ============================================================
   4. COUNTER (CLOSURE) — increment / decrement / reset
   ============================================================
function counter() {
  let count = 0;

  function counte() {
    return ++count;
  }
  function decre() {
    return --count;
  }
  function reset() {
    return (count = 0);
  }

  return {
    counte,
    decre,
    reset,
  };
}

const counter1 = counter();
console.log(counter1.counte());
console.log(counter1.decre());
console.log(counter1.counte());
console.log(counter1.counte());
console.log(counter1.reset());
*/


/* ============================================================
   5. BASIC PROMISE + ASYNC/AWAIT WRAPPER
   ============================================================
function promises() {
  return new Promise((resolve, reject) =>
    setTimeout(() => resolve('success'), 1000)
  );
}

async function prom(fn) {
  try {
    const res = await fn();
    console.log(res);
  } catch (err) {
    console.log(err);
  }
}

const result = prom(promises);
*/


/* ============================================================
   6. PROMISE WITH RANDOM RESOLVE/REJECT + Promise.all
   ============================================================
function promises() {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (Math.random() > 0.5) resolve('success');
      else reject('error');
    }, 1000)
  );
}

async function prom(fn) {
  try {
    const res = await fn();
    console.log(res);
    return res;
  } catch (err) {
    console.log(err);
    throw err;
  }
}

const result1 = prom(promises);
const result2 = prom(promises);

Promise.all([result1, result2])
  .then((val) => console.log('op', val))
  .catch((err) => console.log(err));
*/


/* ============================================================
   7. DEBOUNCE FUNCTION
   ============================================================
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

const search = debounce((text) => {
  console.log('Searching:', text);
}, 500);

search('J');
search('Jo');
search('Josh');
*/


/* ============================================================
   8. FETCH API — async/await version
   ============================================================
async function fetchapi() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  const result = await res.json();
  console.log(result.title);
}

fetchapi();
*/


/* ============================================================
   9. FETCH API — .then() version
   ============================================================
function fetchApi() {
  fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then((res) => console.log(res.json()));
  // .then(resu => console.log(resu.body))
}

fetchApi();
*/


/* ============================================================
   10. LOAD POSTS + SEARCH POSTS BY KEYWORD
   ============================================================
let allPosts = [];

async function loadPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  allPosts = await res.json();
}

function searchPosts(keyword) {
  const result = allPosts.filter((post) => post.title.includes(keyword));
  console.log(result);
}

async function declare() {
  await loadPosts();
  searchPosts('qui');
}

declare();
*/


/* ============================================================
   11. PALINDROME CHECK — reverse loop (build string backwards)
   ============================================================
const str = 'MOM';
let name1 = '';

for (let i = str.length - 1; i >= 0; i--) {
  name1 = name1 + str[i];
}

name1 = name1.toLowerCase();

if (name1 == str) {
  console.log('palindrome');
} else {
  console.log('not a palindrome');
}

console.log(name1);
*/


/* ============================================================
   12. PALINDROME CHECK — split/reverse/join (shorthand)
   ============================================================
const str = 'Josh';
let name1 = str.split('').reverse().join('');
console.log(name1);
*/


/* ============================================================
   13. PALINDROME CHECK — two-pointer comparison
   ============================================================
const str = 'MOM';
let isPalindrome = true;

for (let i = 0; i < str.length / 2; i++) {
  if (str[i] !== str[str.length - 1 - i]) {
    isPalindrome = false;
    break;
  }
}

console.log(isPalindrome ? 'palindrome' : 'not a palindrome');
*/


/* ============================================================
   14. PRIME NUMBERS 1–100 — brute force
   ============================================================
const result = primeno();
console.log(result);

function primeno() {
  let arr = [];
  for (let num = 2; num <= 100; num++) {
    let isPrime = true;

    for (let i = 2; i < num; i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      arr.push(num);
    }
  }
  return arr;
}
*/


/* ============================================================
   15. PRIME NUMBERS 1–100 — optimized (sqrt bound)
   ============================================================
for (let num = 2; num <= 100; num++) {
  let isPrime = true;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime) {
    console.log(num);
  }
}
*/