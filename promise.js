/* ============================================================
   1. DELAYED MESSAGE — promise with invalid-time rejection
   ============================================================
function delayMessage(str, time) {
  return new Promise((resolve, reject) => {
    if (time < 0) {
      return reject('Invalid time');
    }
    setTimeout(() => resolve(str), time);
  });
}

async function run() {
  try {
    const res = await delayMessage('Hello', -1);
    console.log(res);
  } catch (err) {
    console.log(err);
  }
}
run();
*/


/* ============================================================
   2. CHECK EVEN/ODD — promise resolve/reject
   ============================================================
function checkNumber(num) {
  return new Promise((resolve, reject) => {
    if (num % 2 == 0) {
      resolve('even num');
    } else {
      reject('odd num');
    }
  });
}

async function result() {
  try {
    const res1 = await checkNumber(4);
    console.log(res1);
    // console.log(checkNumber(3))
  } catch (err) {
    console.log(err);
  }
}
result();
*/


/* ============================================================
   3. USER -> POSTS -> COMMENTS — sequential async/await chain
   ============================================================
function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('User fetched');
      resolve({ id: 1, name: 'Josh' });
    }, 1000);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Post Id fetched');
      resolve({ Postid: 101 });
    }, 1000);
  });
}

function getComments(Postid) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Comments fetched');
      resolve({ Comments: 'success' });
    }, 1000);
  });
}

async function run() {
  try {
    const res1 = await getUser();
    const res2 = await getPosts(res1.id);
    const res3 = await getComments(res2.Postid);
    console.log('Final comments:', res3);
  } catch (err) {
    console.log(err);
  }
}
run();
*/


/* ============================================================
   4. USER -> POSTS -> COMMENTS — same chain using .then()
   (relies on getUser/getPosts/getComments defined above)
   ============================================================
getUser()
  .then((user) => {
    console.log('user', user);
    return getPosts(user.id);
  })
  .then((pid) => {
    console.log('postID', pid);
    return getComments(pid.postid);
  })
  .then((comment) => {
    console.log('comments', comment);
  });
*/


/* ============================================================
   5. USER -> ORDERS -> PAYMENTS — sequential async/await chain
   ============================================================
function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('User loaded');
      resolve({ id: 1, name: 'Josh' });
    }, 1000);
  });
}

function getOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Orders loaded');
      resolve({ Orderid: 101 });
    }, 1000);
  });
}

function getPayments(Orderid) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Payment loaded');
      resolve({ Comments: 'success' });
    }, 1000);
  });
}

async function loadData() {
  try {
    const result = await getUser();
    console.log(result);
    const result1 = await getOrders(result.id);
    console.log(result1);
    const result2 = await getPayments(result1.Orderid);
    console.log(result2);
  } catch (err) {
    console.log(err);
  }
}
loadData();
*/


/* ============================================================
   6. PARALLEL FETCHES — Promise.all wrapped in try/catch
   ============================================================
function fetchA() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('fetched1');
    }, 3000);
  });
}

function fetchB() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('fetched2');
    }, 2000);
  });
}

function fetchC() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject('fetched3');
    }, 2000);
  });
}

function run(prom) {
  try {
    return Promise.all(prom);
  } catch (err) {
    console.log(err);
  }
}
*/


/* ============================================================
   7. CUSTOM Promise.all IMPLEMENTATION (manual)
   (relies on fetchA/fetchB/fetchC defined above)
   ============================================================
function run(prom) {
  return new Promise((resolve, reject) => {
    const res = [];
    let completed = 0;
    prom.forEach((p, index) => {
      p.then((val) => {
        res[index] = val;
        completed++;

        if (completed === prom.length) {
          resolve(res);
        }
      }).catch((err) => {
        reject(err);
      });
    });
  });
}

run([fetchA(), fetchB(), fetchC()])
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
*/


/* ============================================================
   8. RETRY LOGIC — sleep + retry on random success/failure
   ============================================================
function fetchA() {
  return new Promise((resolve, reject) => {
    if (Math.random() > 0.7) {
      resolve('success');
    } else {
      reject('failed');
    }
  });
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

async function retry(fn, retries) {
  let attempt = 0;

  while (attempt < retries) {
    try {
      attempt++;
      console.log(`Attempt ${attempt}...`);

      return await fn();
    } catch (e) {
      if (attempt >= retries) {
        throw e;
      }

      await sleep(1000);
    }
  }
}

retry(fetchA, 3)
  .then(console.log)
  .catch(console.error);
*/


/* ============================================================
   9. SEQUENTIAL EXECUTION OF AN ARRAY OF PROMISE-RETURNING FUNCTIONS
   ============================================================
const promises = [
  () => new Promise((resolve) => setTimeout(() => resolve('A'), 1000)),
  () => new Promise((resolve) => setTimeout(() => resolve('B'), 2000)),
  () => new Promise((resolve) => setTimeout(() => resolve('C'), 3000)),
];

async function sequential(fn) {
  const results = [];
  for (let fns of fn) {
    const value = await fns();
    results.push(value);
  }
  return results;
}

sequential(promises).then((val) => console.log(val));
*/