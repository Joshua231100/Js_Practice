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

/*===================================================================================*/

function customSort(arr) {
  const numbers = [];
  const strings = [];

  // Separate numbers and strings
  for (const item of arr) {
    if (typeof item === "number") {
      numbers.push(item);
    } else if (typeof item === "string") {
      strings.push(item);
    }
  }

  // Bubble sort numbers
  for (let i = 0; i < numbers.length - 1; i++) {
    for (let j = 0; j < numbers.length - 1 - i; j++) {
      if (numbers[j] > numbers[j + 1]) {
        let temp = numbers[j];
        numbers[j] = numbers[j + 1];
        numbers[j + 1] = temp;
      }
    }
  }

  // Bubble sort strings
  for (let i = 0; i < strings.length - 1; i++) {
    for (let j = 0; j < strings.length - 1 - i; j++) {
      if (strings[j] > strings[j + 1]) {
        let temp = strings[j];
        strings[j] = strings[j + 1];
        strings[j + 1] = temp;
      }
    }
  }

  return [...strings, ...numbers];
}

const input = ["g", "s", 5, 2, "c", "e", 6, 1, "a"];
console.log(customSort(input));

/*======================================================================================*/

function generateAtoZ() {
  let result=[]
  // your solution here
  for (let i = 65; i <= 90; i++)
  {
    result.push(String.fromCharCode(i))
  }
return result
}

console.log(generateAtoZ())

/*========================================================================================*/

var isPalindrome = function(x) {
  let original=x
  let reverse=0
  while (x>0)
  {
   let digit = x % 10;
    reverse = reverse * 10 + digit;
    x = Math.floor(x / 10);
  }
  return reverse===original
  };

console.log(isPalindrome(121))

/*=========================================================================================*/
var twoSum = function(nums, target) {
    let sum=0
  for(let i=0;i<nums.length;i++)
  {
      for(let j=i+1;j<nums.length;j++)
    if(nums[i]+nums[j]==target)
    {
        return[i,j]
    }
  }
};
console.log(twoSum([1,4,2,3,5],9))

/************************************************************************************************* */

function numToStr(str)
{
    let final=[]
    const result=str.split('').map((it)=>isNaN(it)?it:Number(it))
    for(let i=0;i<result.length;i++)
    {
        if(typeof(result[i])=='number')
        {
            const convert=result[i-1].charCodeAt(0)+result[i]
            final.push(String.fromCharCode(convert))
        }
        else{
            final.push(result[i])
        }
    }
    return final.join('')
}

console.log(numToStr('a1b2cd3'))
/*===========================================================================================*/

function numToStr(str) {
    let final = "";

    for (let i = 0; i < str.length; i++) {
        if (isNaN(str[i])) {
            final += str[i];
        } else {
            final += String.fromCharCode(str[i - 1].charCodeAt(0) + Number(str[i]));
        }
    }

    return final;
}

console.log(numToStr("a1b2cd3")); // abbdcdg
