function isPalindrome(n) {
    let temp = n
    let rev = 0
    
    while (temp > 0) {
        let rem = temp % 10
        rev = rev * 10 + rem
        temp =Math.floor(temp/10)
    }
    return rev===n
}

console.log(isPalindrome(141));
console.log(isPalindrome(153));
