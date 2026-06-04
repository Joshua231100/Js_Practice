// console.log([]==![])

// [] == ![]
// [] == false
// [] == 0
// "" == 0 ([].toString() → "")
// 0 == 0
// true
// console.log(typeof(null)) //object
// console.log(typeof(undefined)) //undefined

// function fn()
// {
//     return //JS assumes you finished the return statement because of the line break.
//     {
//     name:"josh"
// }
// }
// console.log(fn())

// const arr=[10,12,18,11,4]

// for(let i=0;i<arr.length;i++)
// {
//         if(arr[i]+arr[i+1]==30)
//         {
//             console.log(i,i+1)
//         }
// }

// const arr=[18,11,10,12,4,16,14,18]

// for(let i=0;i<arr.length;i++)
// {
//     for(let j=i+1;j<arr.length;j++)
//     {
//         if(arr[i]+arr[j]==30)
//         {
//             console.log(i,j)
//         }
        
//     }
// }

// function reverseString(str)
// {
//     let reversed='';
//     for(let i=str.length-1;i>=0;i--)
//     {
//         reversed=reversed+str[i]
//     }
// return reversed;
// }
// console.log(reverseString("hello"))


// function max(arr)
// {
//     const res=Math.max(...arr);
//     return res;
// }
// console.log(max([2,5,1,9]))

// function max(arr)
// {
//     let maxValue = arr[0];

//     for(let i = 1; i < arr.length; i++)
//     {
//         if(arr[i] > maxValue)
//         {
//             maxValue = arr[i];
//         }
//     }
//     return maxValue;
// }

// console.log(unique([1,2,2,3,4,4])) // [1,2,3,4]

// function unique(arr)
// {
//     const newarr=[...new Set(arr)]
//     return newarr
// }

// console.log(countVowels("javascript"));

// function countVowels(str1)
// {
//     let count=0;
//     const str=str1.toLowerCase();
//     for(let i=0;i<str.length;i++)
//     {
//         if(str[i]=='a'||str[i]=='e'||str[i]=='i'||str[i]=='o'||str[i]=='u')
//         {
//             count+=1;
//         }
//     }
//     return count;
// }

// console.log(isPalindrome("madam"))

// function isPalindrome(str){
// let newarr=''
//     for(let i=str.length-1;i>=0;i--)
//     {
//         newarr+=str[i]
//     }
//     if(newarr==str)
//     {
//         return 'Palindrome'
//     }
//     else
//     {   
//         return 'not a palindrome'
//     }
// }



