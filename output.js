function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      result = fn.apply(this, args);
      called = true;
    }
    return result;
  };
}

function initialize(x) {
  console.log("Initializing with", x);
  return x * 2;
}

const safeInit = once(initialize);

console.log(safeInit(5)); // logs "Initializing with 5", returns 10
console.log(safeInit(99)); // no log, returns 10 (cached, ignores new arg)
console.log(safeInit(1));  // no log, returns 10

/* ===========================================================================================*/

function shift(arr,k)
{
    let arr1=[]
    if(arr.length<k)
    {
        k= k%arr.length
    }
    
       return arr1=arr.slice(arr.length-k).concat(arr.slice(0,arr.length-k))
}

console.log(shift([1,2,3,4,5],1))

/* ===========================================================================================*/

/*Using Reverse algorithm*/
function rotate(arr, k) {

    k = k % arr.length;

    reverse(arr, 0, arr.length - 1);

    reverse(arr, 0, k - 1);

    reverse(arr, k, arr.length - 1);

    return arr;
}

function reverse(arr, start, end) {

    while (start < end) {

        let temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;

        start++;
        end--;
    }
}

console.log(rotate([1,2,3,4,5], 2));