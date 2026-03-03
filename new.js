// function sum(arr)
// {
//  return arr.reduce((acc, curr)=>acc+curr,0);
// }

// console.log(sum([1,2,3,4]))

// function deletef(arr)
// {
// return arr.filter((i)=>i%2===0)
// }
// console.log(deletef([1,2,3,4]))

// function mapp(arr)
// {
//     return arr.map((a)=>a*2)
// }
// console.log(mapp([1,2,3,4]))

// function counter()
// {   let count=0;
//     function counte()
//     {
//         return ++count;
//     }
//     function decre()
//     {
//         return --count;
//     }
//     function reset()
//     {
//         return count=0;
//     }
//     return{
//         counte, 
//         decre,
//         reset
//     }
// }

// const counter1=counter();
// console.log(counter1.counte())
// console.log(counter1.decre())
// console.log(counter1.counte())
// console.log(counter1.counte())
// console.log(counter1.reset())

// function promises()
// {
//     return new Promise((resolve,reject)=>setTimeout(()=>resolve ('success'),1000));
// }

// async function prom(fn)
// {
//     try
//     {
//         const res=await fn();
//         console.log(res)
//     }
//     catch(err)
//     {
//         console.log(err)
//     }
// }

// const result=prom(promises)

// function promises()
// {
//     return new Promise((resolve,reject)=>setTimeout(()=>{
//        if (Math.random()>0.5)resolve ('success')
//         else reject ('error')}
//      ,1000));
// }

// async function prom(fn)
// {
//     try
//     {
//         const res=await fn();
//         console.log(res)
//         return res
//     }
//     catch(err)
//     {
//         console.log(err)
//         throw err
//     }
// }

// const result1=prom(promises);
// const result2=prom(promises);
// Promise.all([result1,result2])
// .then(val=>console.log('op', val))
// .catch(err=>console.log(err))

// function debounce(fn, delay) {
//   let timer;
//   return function (...args) {
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//       fn.apply(this, args);
//     }, delay);
//   };
// }

// const search = debounce((text) => {
//   console.log("Searching:", text);
// }, 500);

// search("J");
// search("Jo");
// search("Josh");

// async function fetchapi()
// {
//     const res=await fetch("https://jsonplaceholder.typicode.com/posts/1")
//     const result=await res.json()
//     console.log(result.title)
// }
// fetchapi()

// function fetchApi()
// {
//     fetch("https://jsonplaceholder.typicode.com/posts/1")
//     .then(res=>console.log(res.json()))
//     //.then(resu=>console.log(resu.body))
// }
// fetchApi()

// let allPosts = [];

// async function loadPosts() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   allPosts = await res.json();
// }

// function searchPosts(keyword) {
//   const result = allPosts.filter(post =>
//     post.title.includes(keyword)
//   );
//   console.log(result);
// }

// async function declare(){
// await loadPosts();
// searchPosts("qui");
// }

// declare()

// const str='MOM'
// let name1=''

// for(let i=str.length-1;i>=0;i--)
// {
//   name1=name1+str[i]
// }
// name1=name1.toLowerCase();
// if(name1==str)
// {
//   console.log('palindrome')
// }
// else
// {
// console.log('not a palindrome')
// }
// console.log(name1)

// const str='Josh'
// let name1=str.split('').reverse().join('');
// console.log(name1)

// const str = 'MOM'
// let isPalindrome = true

// for (let i = 0; i < str.length / 2; i++) {
//   if (str[i] !== str[str.length - 1 - i]) {
//     isPalindrome = false
//     break
//   }
// }

// console.log(isPalindrome ? 'palindrome' : 'not a palindrome')

// const result= primeno();
// console.log(result)

// function primeno()
// {
//     let arr=[];
// for (let num = 2; num <= 100; num++) {
//   let isPrime = true;

//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }
//   if (isPrime) 
//     {
//         arr.push(num)
//     };
// }
// return arr
// }

// other way

// for (let num = 2; num <= 100; num++) {
//   let isPrime = true;

//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }


