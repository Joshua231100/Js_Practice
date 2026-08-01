//-------------------------------Reverse----------------------------------------------
function reverse(str)
{
    let newstr=''
    for(let i=str.length-1;i>=0;i--)
    {
        newstr+=str[i]
    }
    return newstr;
}

console.log(reverse('Josh'))

function findduplicate(arr)
{
  const result=arr.filter((item,index)=>arr.indexOf(item)!==index)

  console.log([...new Set(result)])
}
//------------------------------Finding duplicates----------------------------------------
findduplicate([1,2,3,2,4,1])
function findDuplicate(arr){
  const count = {};
  const result = [];

  for(let num of arr){
    count[num] = (count[num] || 0) + 1;
  }

  for(let key in count){
    if(count[key] > 1){
      result.push(Number(key));
    }
  }

  return result;
}

//------------------------------------------------Find the largest No----------------------------

function findLargest(arr)
{
    let max=arr[0];
    for(let i=1;i<arr.length;i++)
    {
        if(arr[i]>max)
        {
            max=arr[i]
        }
    }
    return max
}

console.log(findLargest([1,4,5,6]))

function findLargest(arr)
{
    const maxy=Math.max(...arr);
    console.log(maxy)
}
findLargest([1,2,3,8,6])

//---------------------------------Flatten the nested array-----------------------------------------
flatten([1,2,[3,4,[5,6,7,8,2]]]);
function flatten(arr)
{
    const flat=arr.flat(Infinity)
    const removedup=[...new Set(flat)]
    console.log(removedup)
}

//checking the type of the input before flattening
export default function flatten(value) {
  if (!Array.isArray(value)) {
    throw new TypeError("Expected an array")
  }

  return value.flat(Infinity)
}

/*------------------------------------Manual---------------------------------------------------*/
let arr=[1,[2,3,[4,5]]]
console.log(flattenArr(arr))

function flattenArr(arr)
{
    let result=[]
    for(let data of arr)
    {
        if(Array.isArray(data))
        {
            result=result.concat(flattenArr(data))
        }
        else{
            result.push(data)
        }
    }
    return result;
}


//----------------------------------Anagram--------------------------------------------------
function isAnagram(a,b){
  return a.split('').sort().join('') === 
         b.split('').sort().join('');
}
console.log(isAnagram('listen','silent'))

//----------------------------------Removing Duplicates---------------------------------------

function removedup(arr)
{
    let final=[]
    for(let i=0;i<arr.length;i++)
        {
            if(arr[i]!=arr[i+1])
            {
                final.push(arr[i])
            }
        }  
        return final  
}

console.log(removedup([1,2,3,4,4,5,5]))
//works only for sorted array
function removedup(arr){
  const result = [];

  for(let i=0;i<arr.length;i++){
    if(result.indexOf(arr[i]) === -1){
      result.push(arr[i]);
    }
  }

  return result;
}
//----------------------------Removing first duplicate--------------------------------------
console.log(removefirstdup([1,2,3,4,5,5]))

function removefirstdup(arr)
{
    let i=0;
    while(i<arr.length)
        {
            if((arr.indexOf(arr[i])===i))
            {
                i++;
            }
            else
            {
                return arr[i]
            }
        }
    
}

//-------------------------------Debounce and throttle-----------------------------------------

function debounce(fn, delay) {
  let timer; 
  // ✅ Stored in closure → remembers timeout between calls

  return function (...args) { // ✅ wrapper (returned) function
    clearTimeout(timer);
    // ✅ cancels previous scheduled execution (if any)

    timer = setTimeout(() => {
      fn(...args); 
      // ✅ original function runs AFTER delay
      // args = [] in your example because nothing is passed
    }, delay);
  };
}

function fn() {
  console.log("Executed!");
}

const debouncedFn = debounce(fn, 500);

debouncedFn(); // ✅ calls wrapper function, args = []

function throttle(fn, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
}

function fn() {
  console.log("Executed!", new Date().toLocaleString());
}


const throttledFn = throttle(fn, 2000);

// simulate rapid calls
setInterval(() => {
  throttledFn();
}, 500);

//-----------------------------------Regex--------------------------------------------------
function cleanString(str){
  return str.trim().replace(/\s+/g, " ");
}

console.log(cleanString("  hello    world   js  "));

let str='josh'
console.log(str.charAt(0).toUpperCase()+ str.slice(1))
function capitalizeWords(str){
  return str.split(" ")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
}

console.log(capitalizeWords("hello world js"));

function extractNumbers(str){
  const matches = str.match(/\d+/g);
  return (matches ? matches.map(Number) : []).join('').split('');
}

console.log(extractNumbers("abc123xyz45"));

//-----------------------------------Multiply------------------------------------------------------

function multiply(a,b)
{       
    let answer=a;
    for(let i=0;i<b-1;i++)
    {
        answer+=a;
    }
    return answer
}
console.log(multiply(3,40))

//-----------------------------sum and product of digits------------------------------------------

  let N = 26
  
  let sum = 0;
  let product = 1;

  while (N > 0) {
    let digit = N % 10;   // get last digit
    sum += digit;           // add to sum
    product *= digit;       // multiply to product
    N = Math.floor(N / 10); // remove last digit
  }

console.log(sum, product)
