//Reverse a number
function reverse(n) {
    let num=n
    let rev = 0

    while (num > 0) {
        let rem = num % 10
         rev = rev * 10 + rem
        num= Math.floor(num/10)
    }
    return rev   
}

let n = 123
console.log(reverse(n));

//reverse a string
function reverseString(str) {
    let newStr=""
    for (let i = str.length - 1; i >= 0; i--){
        newStr +=str[i]
    }
    console.log(newStr);
}
let str = "samad"
reverseString(str)


//reverse an array(creating new array)
function reverseArray(arr) {
    let arr2=[]
    for (let i = arr.length-1; i >= 0; i--){
        arr2.push(arr[i])
    }
    console.log(arr2);
    
}
let arr = [1, 2, 3, 4, 5]
// reverseArray(arr)

//reverse an array(without creating new array inplace)
function reverseArrayInPlace(arr) {
    let start = 0
    let end = arr.length - 1
    
    while (start < end) {
        let temp = arr[start]
        arr[start] = arr[end]
        arr[end] = temp
        
        start++
        end--
    }
    console.log(arr);
}
reverseArrayInPlace(arr)
