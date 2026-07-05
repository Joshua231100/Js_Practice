/* ============================================================
   1. BASIC PROMISES — sequential await + Promise.all (with one rejection)
   ============================================================
const pro = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('1 second passed');
  }, 1000);
});

const pro2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('2 seconds passed');
  }, 2000);
});

const proerror = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject('this caused an error');
  }, 3000);
});

async function handleProm() {
  try {
    const val = await pro;
    console.log(val);
    const val2 = await pro2;
    console.log(val2);
    const val3 = await Promise.all([pro, proerror, pro2]);
    console.log(val3);
  } catch (err) {
    console.log('Error:', err);
  }
}
handleProm();
*/


/* ============================================================
   2. PROMISE.RACE — first API response wins
   ============================================================
async function api(name) {
  const time = Math.floor(Math.random() * 3000) + 1000;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(name + 'in' + time + 'ms');
    }, time);
  });
}

const val = api('api 1 fetched');
const val1 = api('api 2 fetched');
const res = await Promise.race([val, val1]);
console.log(res);
*/


/* ============================================================
   3. PROMISE.ALL POLYFILL (custom implementation)
   ============================================================
const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('resolved');
  }, 1000);
});

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('resolved');
  }, 2000);
});

const promise3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('rejected');
  }, 3000);
});

function mypromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const res = [];
    let completed = 0;
    promises.forEach((p, index) => {
      p.then((val) => {
        res[index] = val;
        completed++;

        if (completed === promises.length) {
          resolve(res);
        }
      }).catch((err) => {
        reject(err);
      });
    });
  });
}

const op = mypromiseAll([promise1, promise2, promise3]);
op.then((res) => console.log(res)).catch((err) => console.log('Error:', err));
*/


/* ============================================================
   4. RUN ASYNC TASKS IN SERIES (one after another, in order)
   ============================================================
const tasks = [
  () => new Promise((res) => setTimeout(() => res('A'), 1000)),
  () => new Promise((res) => setTimeout(() => res('B'), 500)),
  () => new Promise((res) => setTimeout(() => res('C'), 2000)),
];

async function runInSeries(tasks) {
  const results = []; // store results here

  for (let task of tasks) {
    // loop one by one
    const value = await task(); // wait
    results.push(value); // store result
  }

  return results; // return array of results
}

runInSeries(tasks)
  .then(console.log) // ["A", "B", "C"]
  .catch(console.error);

// attach this code to test the time taken
console.time('test');
runInSeries(tasks).then((res) => {
  console.log(res);
  console.timeEnd('test');
});
*/


/* ============================================================
   5. RUN TASKS WITH A CONCURRENCY LIMIT (worker-pool pattern)
   ------------------------------------------------------------
   you have many async tasks, but only `limit` run at a time —
   when one finishes, the next one starts.
   ============================================================
function createTask(name, time) {
  return () => new Promise((res) => setTimeout(() => res(name), time));
}

const tasks = [
  createTask('A', 1000),
  createTask('B', 2000),
  createTask('C', 1500),
  createTask('D', 500),
];

async function runWithLimit(tasks, limit) {
  const results = [];
  let index = 0;

  async function worker() {
    while (index < tasks.length) {
      const currentIndex = index;
      index++;

      const result = await tasks[currentIndex]();
      results[currentIndex] = result;
    }
  }

  const workers = [];

  for (let i = 0; i < limit; i++) {
    workers.push(worker());
  }

  await Promise.all(workers);
  return results;
}

// test
console.time('test');
runWithLimit(tasks, 1).then((res) => {
  console.log(res);
  console.timeEnd('test');
});
*/


/* ============================================================
   6. RETRY LOGIC — promise-returning fn version
   ------------------------------------------------------------
   call fn(); if it succeeds, return result; if it fails, wait
   1 second and try again; if retries run out, throw the error.
   ============================================================
function unstableAPI() {
  return new Promise((resolve, reject) => {
    if (Math.random() < 0.7) reject('failed'); // 70% fail chance
    else resolve('success');
  });
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

async function retry(fn, retries) {
  try {
    return await fn();
  } catch (e) {
    if (retries === 1) {
      throw e;
    }
    await sleep(1000);
    return retry(fn, retries - 1);
  }
}

retry(unstableAPI, 3)
  .then(console.log)
  .catch(console.error);
*/


/* ============================================================
   7. RUN TASKS UNTIL FIRST ERROR (stop on failure)
   ============================================================
const tasks = [
  () => Promise.resolve('A'),
  () => Promise.resolve('B'),
  () => Promise.reject('C failed'),
  () => Promise.resolve('D'),
];

async function runUntilError(tasks) {
  const results = [];
  for (const task of tasks) {
    try {
      const val = await task();
      results.push(val);
    } catch (e) {
      throw e; // stop here
    }
  }

  return results;
}
*/


/* ============================================================
   8. forEach vs for..of WITH ASYNC TASKS (behavior comparison)
   ------------------------------------------------------------
   Notes:
   - forEach: doesn't await between iterations — everything runs,
     even after "C FAILED", D still runs. ❌
   - for..of: awaits properly — stops exactly at the failure,
     D never runs. ✅
   ============================================================
const tasks = [
  () => new Promise((res) => setTimeout(() => res('A'), 1000)),
  () => new Promise((res) => setTimeout(() => res('B'), 500)),
  () => new Promise((res, rej) => setTimeout(() => rej('C FAILED'), 300)),
  () => new Promise((res) => setTimeout(() => res('D'), 200)),
];

// 1) forEach version
console.log('START foreach');
tasks.forEach(async (task) => {
  try {
    const val = await task();
    console.log(val);
  } catch (e) {
    console.log('ERROR:', e);
  }
});

// 2) for..of version
(async function () {
  console.log('START for..of');
  for (const task of tasks) {
    try {
      const val = await task();
      console.log(val);
    } catch (e) {
      console.log('ERROR:', e);
      break;
    }
  }
})();
*/


/* ============================================================
   9. CLOSURE COUNTER
   ============================================================
function createCounter() {
  let count = 0;
  function counte() {
    return ++count;
  }
  return counte;
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
*/


/* ============================================================
   10. RETRY LOGIC — async function (throw-based) version
   ============================================================
async function unstableAPI() {
  if (Math.random() < 0.7) throw 'failed';
  return 'success';
}

async function retry(fn, retries) {
  try {
    return await fn();
  } catch (e) {
    if (retries == 1) {
      throw e;
    }
    console.log(`Retrying... attempts left: ${retries - 1}`);
    await new Promise((res) => setTimeout(res, 1000));
    return retry(fn, retries - 1);
  }
}

retry(unstableAPI, 3)
  .then(console.log)
  .catch(console.error);
*/


/* ============================================================
   11. PALINDROME CHECK — split/reverse/join
   ============================================================
function isPalindrome(str) {
  const cleaned = str.toLowerCase();
  return cleaned === cleaned.split('').reverse().join('');
}

console.log(isPalindrome('MOM'));
console.log(isPalindrome('RaceCar'));
*/


/* ============================================================
   12. PALINDROME CHECK — two-pointer comparison
   ============================================================
function isPalindrome(str) {
  str = str.toLowerCase();

  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++;
    right--;
  }
  return true;
}
*/


/* ============================================================
   13. REMOVE DUPLICATES — using Set
   ============================================================
function removeDup(arr) {
  let array = [...new Set(arr)];
  return array;
}

const res = removeDup([1, 2, 3, 2, 1, 4]);
console.log(res);
*/


/* ============================================================
   14. COUNT CHARACTERS IN A STRING
   ============================================================
function countChars(str) {
  const map = {};

  for (let char of str) {
    if (map[char]) {
      map[char]++;
    } else {
      map[char] = 1;
    }
  }

  return map;
}

console.log(countChars('banana'));
// { b: 1, a: 3, n: 2 }
*/