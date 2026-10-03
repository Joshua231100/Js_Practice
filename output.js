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
/*===============================================================================================*/
function twoSum(arr, target) {
    let map = {};

    for (let i = 0; i < arr.length; i++) {
        let required = target - arr[i];

        if (map[required] !== undefined) {
            return [map[required], i];
        }

        map[arr[i]] = i;
    }

    return [];
}

console.log(twoSum([2, 7, 11, 15], 17));
/*===========================================================================================*/
function groupAnagrams(arr)
{
    let map={}
    for(let ar of arr)
    {
       let sort=ar.split('').sort().join('')
       if(map[sort])
       {
        map[sort].push(ar)
       }
       else
       {
        map[sort]=[ar]
       }
    }
    console.log(map)
    console.log(Object.values(map))
}

groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);

/***********************************************************************************/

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

/*******************************************************************************************/

function longestConsecutive(arr) {
    let map={}
    let longest=0
    for(let ar of arr)
    {
        map[ar]=true
    }

    for (let num of arr) {

        // Start only if num is the beginning of a sequence
        if (!map[num - 1]) {

            let current = num;
            let count = 1;

            // Check consecutive numbers
            while (map[current + 1]) {
                current++;
                count++;
            }

            longest = Math.max(longest, count);
        }
    }
    console.log(longest) 

}
longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]);
/**********************************************************************************************/

function productExceptSelf(arr) {
    let result = new Array(arr.length).fill(1);

    // Left → Right
    let prefix = 1;

    for (let i = 0; i < arr.length; i++) {
        result[i] = prefix;
        prefix = prefix * arr[i];
    }

    // Right → Left
    let suffix = 1;

    for (let i = arr.length - 1; i >= 0; i--) {
        result[i] = result[i] * suffix;
        suffix = suffix * arr[i];
    }

    return result;
}

console.log(productExceptSelf([1, 2, 3, 4]));
/*****************************************************************************************************/
//Sliding window

function maxSum(arr, k) {
    let sum = 0;

    // Calculate sum of first window
    for (let i = 0; i < k; i++) {
        sum += arr[i];
    }

    let max = sum;

    // Slide the window
    for (let i = k; i < arr.length; i++) {
        sum = sum - arr[i - k] + arr[i];

        max = Math.max(max, sum);
    }

    return max;
}

console.log(maxSum([2, 1, 5, 1, 3, 2], 3));
/**************************************************************************************************/
function firstUniqueChar(str) {
    let map={}
  for(let st of str)
  {
    if(map[st])
    {
        map[st]++
    }
    else
    {
        map[st]=1
    }
  }
  const result = Object.keys(map).find(key => map[key] === 1);

return result??null
}
console.log(firstUniqueChar("aabbcdd"));   // "c"

/***********************************************************************************************/
function mostFrequent(arr) {
  let map={}
  for(let ar of arr)
  {
    if(map[ar])
    {
        map[ar]++
    }
    else
    {
        map[ar]=1
    }
  }
    let max = 0;
    let result;

for (let key of Object.keys(map)) {
    if (map[key] > max) {
        max = map[key];
        result = key;
    }
}
return result
}
console.log(mostFrequent([1, 2, 2, 3, 2, 4])); 
// 2

/*********************************************************************************************/
function firstDuplicate(arr) {
    let map = {};

    for (let ar of arr) {
        if (map[ar]) {
            return ar;
        } else {
            map[ar] = true;
        }
    }

    return null;
}

console.log(firstDuplicate([2, 1, 3, 5, 3, 2]));

/******************************************************************************/

const arr = [3, "apple", 1, "banana", 2, "orange", 4];

const numbers = arr
  .filter(item => typeof item === "number")
  .sort((a, b) => a - b);

let index = 0;

const result = arr.map(item => {
  if (typeof item === "number") {
    return numbers[index++];
  }

  return item;
});

console.log(result);

/******************************************************************************************/



function sum(arr,num)
{
    let map={}

   for(let i=0;i<arr.length;i++)
   {
    let complement=num-arr[i]
    if(map[complement]!==undefined) return [map[complement],i]
    map[arr[i]]=i
   }
}

console.log(sum([2, 7, 11, 15],22))

const nums = [2, 7, 11, 15];
const target = 9;
function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const expect = target - nums[i];

        if (map.has(expect)) {
            return [map.get(expect), i];
        }

        map.set(nums[i], i);
    }
}
console.log(twoSum(nums,target))



/**********************************************************************************************/
function merge(arr1, m, arr2, n) {
    let i = m - 1;
    let j = n - 1;
    let k = m + n - 1;

    while (j >= 0) {
        if (i >= 0 && arr1[i] > arr2[j]) {
            arr1[k] = arr1[i];
            i--;
        } else {
            arr1[k] = arr2[j];
            j--;
        }

        k--;
    }
}

let arr1 = [1, 3, 5, 7, 0, 0, 0, 0];
let arr2 = [2, 4, 6, 8];

merge(arr1, 4, arr2, 4);

console.log(arr1);

/***********************************************************************************************/

const users = [
  { name: "John", department: "IT" },
  { name: "Alice", department: "HR" },
  { name: "Bob", department: "IT" },
  { name: "Sara", department: "HR" },
  { name: "Mike", department: "Finance" }
];

const grouped = users.reduce((acc, user) => {
  const key = user.department;

  if (!acc[key]) {
    acc[key] = [];
  }

  acc[key].push(user);

  return acc;
}, {});

console.log(grouped);
/***********************************************************************************************/

const employees = [
    { name: "John", department: "IT", salary: 50000 },
    { name: "Sam", department: "HR", salary: 40000 },
    { name: "Mike", department: "IT", salary: 60000 },
    { name: "Sara", department: "Finance", salary: 70000 },
    { name: "Tom", department: "HR", salary: 45000 }
];
const final=employees.reduce((acc,user)=>{
    const key=user.department;
    if(!acc[key])
    {
        acc[key]={
            employees:[],
            totalSalary:0
        }
    }
    acc[key].employees.push(user.name)
    acc[key].totalSalary=acc[key].totalSalary+user.salary
    return acc
},{})
console.log(final)
/********************************************************************************************/
function common(arr1, arr2) {
    let set = new Set(arr1)
    let result = []

    for (let i = 0; i < arr2.length; i++) {
        if (set.has(arr2[i])) {
            result.push(arr2[i])
        }
    }

    return result
}

console.log(common([1, 3, 4, 5], [6, 3, 4, 5, 1]))
