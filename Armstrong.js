function isArmstrong(n) {
    let temp = n
    let sum = 0
    
    while (temp > 0) {
        let rem = temp % 10
        sum += rem * rem * rem
        temp=Math.floor(temp/10)
    }
    return sum===n
}
console.log(isArmstrong(153));
console.log(isArmstrong(141));
