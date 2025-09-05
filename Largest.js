function largest(arr) {
    let largest = -Infinity
    
    for (let i = 0; i < arr.length; i++){
        if (arr[i] > largest) {
            largest=arr[i]
        }
    }
    console.log(largest);  
}

let arr = [10, 5, 8, 20, 20]
largest(arr)